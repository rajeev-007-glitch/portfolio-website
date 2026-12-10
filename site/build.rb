require "cgi"
require "date"
require "erb"
require "fileutils"
require "json"
require "rdoc"
require "rdoc/markdown"
require "time"
require "uri"

class ArticleHtml < RDoc::Markup::ToHtml
  def gen_url(url, text)
    return CGI.escapeHTML(text) unless safe_url?(url.delete_prefix("link:").delete_prefix("rdoc-label:"))

    super
  end

  def handle_RDOCLINK(url)
    return super unless url.start_with?("rdoc-image:")

    source = url.delete_prefix("rdoc-image:")
    return "" unless safe_url?(source)

    %(<img src="#{CGI.escapeHTML(source)}" alt="" loading="lazy">)
  end

  def accept_heading(heading)
    level = [[heading.level, 2].max, 6].min
    @res << "<h#{level}>#{to_html(heading.text)}</h#{level}>\n"
  end

  def accept_verbatim(verbatim)
    @res << "<pre><code>#{CGI.escapeHTML(verbatim.text)}</code></pre>\n"
  end

  private

  def safe_url?(value)
    return false if value.match?(/[\s<>"'\\]/)

    uri = URI.parse(value)
    uri.scheme.nil? || %w[http https mailto].include?(uri.scheme.downcase)
  rescue URI::InvalidURIError
    false
  end
end

class Site
  ROOT = File.expand_path("..", __dir__)
  DIST = File.join(ROOT, "dist")
  NAME = "Rajeev Singh Jadon"
  DESCRIPTION = "Platform engineering, site reliability and technical writing by Rajeev Singh Jadon."
  SLUG = /\A[a-z0-9]+(?:-[a-z0-9]+)*\z/
  PLATFORMS = { "medium" => "Medium", "aws_community" => "AWS Community" }.freeze
  FRONT_MATTER = /\A---\s*\n(.*?)\n---\s*\n(.*)\z/m

  def initialize
    @data = JSON.parse(File.read(File.join(__dir__, "portfolio.json"), encoding: "UTF-8"))
    @profile = @data.fetch("profile")
    production_host = ENV.fetch("VERCEL_PROJECT_PRODUCTION_URL", "")
    default_url = production_host.empty? ? "" : "https://#{production_host}"
    @site_url = ENV.fetch("SITE_URL", default_url).sub(%r{/+$}, "")
    unless @site_url.empty? || @site_url.match?(%r{\Ahttps?://[^/?#\s]+(?:/[^?#\s]*)?\z})
      raise "SITE_URL must be an absolute HTTP(S) URL without a query or fragment."
    end
    @form_url = ENV.fetch("CONTACT_FORM_URL", "https://formspree.io/f/xjybybzy")
    raise "CONTACT_FORM_URL must be an HTTPS URL" unless valid_https?(@form_url)

    @posts = Dir.glob(File.join(ROOT, "content/posts/*.md")).map { |file| read_post(file) }
                .sort_by { |post| [post.fetch("date"), post.fetch("slug")] }.reverse
    names = @posts.map { |post| post["legacy"] }.compact
    raise "Duplicate legacy path" unless names.uniq == names
  end

  def build
    FileUtils.rm_rf(DIST)
    FileUtils.mkdir_p(DIST)
    FileUtils.cp_r(File.join(ROOT, "public/."), DIST)
    render("index.html", "home", "#{NAME} | DevOps & SRE Engineer", DESCRIPTION, section: "home", path: "")
    render("blog/index.html", "blog", "Writing | #{NAME}", "Engineering notes on cloud infrastructure, Kubernetes and reliability.", section: "blog", path: "blog/")
    @posts.each do |entry|
      path = post_path(entry)
      render("#{path}index.html", "article", "#{entry.fetch("title")} | #{NAME}", entry.fetch("description"), section: "blog", path: path, post: entry)
      next unless entry["legacy"]

      legacy = entry.fetch("legacy")
      render("#{legacy}/index.html", "article", "#{entry.fetch("title")} | #{NAME}", entry.fetch("description"),
             section: "blog", path: "#{legacy}/", canonical: path, post: entry)
    end
    write("404.html", layout("not-found", "Page not found | #{NAME}", DESCRIPTION, path: "404.html"))
    write_feeds unless @site_url.empty?
    puts "Built portfolio and #{@posts.length} blog #{ @posts.length == 1 ? 'post' : 'posts' } in dist/"
  end

  def escape(value)
    CGI.escapeHTML(value.to_s)
  end

  def relative(path, destination)
    return escape(absolute(destination)) if path == "404.html" && !@site_url.empty?

    levels = path.count("/")
    "#{levels.zero? ? './' : '../' * levels}#{destination}"
  end

  def post_path(post)
    "blog/#{post.fetch('slug')}/"
  end

  def date_label(date)
    date.strftime("%b %-d, %Y")
  end

  def tags(items)
    %(<ul class="tags" aria-label="Topics">#{items.map { |item| "<li>#{escape(item)}</li>" }.join}</ul>)
  end

  def architecture_board(architecture)
    template("architecture-board", binding)
  end

  def project_diagram(diagram_title, architecture)
    template("project-diagram", binding)
  end

  def cards(posts, path)
    posts.map do |post|
      template("post-card", binding)
    end.join
  end

  private

  def valid_https?(value)
    uri = URI.parse(value.to_s)
    uri.is_a?(URI::HTTPS) && !uri.host.to_s.empty? && uri.userinfo.nil?
  rescue URI::InvalidURIError
    false
  end

  def read_post(file)
    slug = File.basename(file, ".md")
    raise "#{file}: invalid post slug" unless SLUG.match?(slug)

    match = FRONT_MATTER.match(File.read(file, encoding: "UTF-8"))
    raise "#{file}: expected front matter before the article" unless match

    post = match[1].lines.each_with_object({}) do |line, fields|
      key, value = line.strip.split(/:\s*/, 2)
      raise "Invalid or repeated field #{key}" if value.nil? || fields.key?(key)
      fields[key] = JSON.parse(value)
    end
    post["slug"] = slug
    %w[title description].each do |key|
      raise "Missing #{key}" unless post[key].is_a?(String) && !post[key].strip.empty?
    end
    post["date"] = Date.iso8601(post.fetch("date"))
    post["tags"] ||= []
    unless post["tags"].is_a?(Array) && post["tags"].all? { |tag| tag.is_a?(String) && !tag.strip.empty? }
      raise "tags must be an array of nonempty strings"
    end
    if post["legacy"] && (!post["legacy"].is_a?(String) || !SLUG.match?(post["legacy"]) || post["legacy"] == "blog")
      raise "Invalid legacy path"
    end
    PLATFORMS.each_key do |key|
      raise "#{key} must be an HTTPS URL" if post.key?(key) && !valid_https?(post[key])
    end
    body = match[2].strip.sub(/\A#[ \t]+[^\n]+\n+/, "")
    raise "Article is empty" if body.empty?
    markdown = RDoc::Markdown.new(RDoc::Markdown::DEFAULT_EXTENSIONS - [:html]).parse(body)
    post["html"] = markdown.accept(ArticleHtml.new(RDoc::Options.new))
    post["minutes"] = [(body.split.length / 220.0).ceil, 1].max
    post
  rescue ArgumentError, JSON::ParserError, KeyError, RuntimeError, TypeError => error
    raise "#{file}: #{error.message}"
  end

  def template(name, context)
    source = File.read(File.join(__dir__, "#{name}.erb"), encoding: "UTF-8")
    ERB.new(source, trim_mode: "-").result(context)
  end

  def layout(view, title, description, path:, section: nil, canonical: path, post: nil)
    content = template(view, binding)
    template("layout", binding)
  end

  def render(filename, view, title, description, **options)
    write(filename, layout(view, title, description, **options))
  end

  def write(filename, content)
    target = File.join(DIST, filename)
    FileUtils.mkdir_p(File.dirname(target))
    File.write(target, content, encoding: "UTF-8")
  end

  def absolute(path)
    "#{@site_url}/#{path}"
  end

  def write_feeds
    entries = @posts.map do |post|
      url = escape(absolute(post_path(post)))
      "<item><title>#{escape(post.fetch('title'))}</title><link>#{url}</link><guid>#{url}</guid>" \
        "<description>#{escape(post.fetch('description'))}</description>" \
        "<pubDate>#{Time.utc(*post.fetch('date').iso8601.split('-').map(&:to_i)).rfc2822}</pubDate></item>"
    end
    write("feed.xml", %(<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>#{NAME} — Writing</title><link>#{escape(absolute('blog/'))}</link><description>#{DESCRIPTION}</description>#{entries.join}</channel></rss>\n))
    urls = ["", "blog/"] + @posts.map { |post| post_path(post) }
    write("sitemap.xml", %(<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">#{urls.map { |url| "<url><loc>#{escape(absolute(url))}</loc></url>" }.join}</urlset>\n))
    File.open(File.join(DIST, "robots.txt"), "a") { |file| file.puts "\nSitemap: #{absolute('sitemap.xml')}" }
  end
end

Site.new.build
