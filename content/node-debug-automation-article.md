# Building an Alert-Driven Kubernetes Node Debug Automation

## Short Summary

I built an incident-response automation that turns a specific Kubernetes node failure signal into a complete, shareable debug bundle without waiting for a human to run commands by hand.

The system watches for application failures caused by node-level clock drift, enriches log-derived alerts with the affected Kubernetes node, sends the alert through a secure webhook, queues the work, starts an on-demand Kubernetes job, collects node diagnostics through a privileged debug pod, uploads the evidence bundle to object storage, and applies a per-node cooldown so flapping alerts do not create duplicate investigations.

This article intentionally removes client-specific identifiers, internal domains, ticket numbers, account IDs, bucket names, repository paths, and private service names. The focus is the engineering pattern and the reliability thinking behind it.

## The Problem

A shared Kubernetes platform occasionally hit a node-level failure mode where system time drift caused signed cloud API requests from workloads on that node to fail. The visible symptom was an application error, but the useful evidence lived on the Kubernetes node: time sync state, system logs, networking events, kubelet logs, container runtime errors, and host-level diagnostics.

Before automation, the response process looked like this:

1. An observability alert fired from log data.
2. The on-call engineer manually inspected logs to identify the affected node.
3. The engineer ran a local debug script against that node.
4. The script created a privileged node-pinned debug pod and collected host diagnostics.
5. The engineer zipped the results and manually shared them for deeper investigation.

That process worked, but it depended on fast human action. Some of the evidence was time-windowed, so every delay reduced diagnostic quality.

## What I Built

I designed and implemented an event-driven automation pipeline for node diagnostics:

1. Log enrichment adds the Kubernetes node name as a log label for the affected environment.
2. The existing alert groups by node name and sends the firing alert to a webhook.
3. A small relay function validates a shared secret and writes a compact message to a queue.
4. A queue-backed Kubernetes ScaledJob starts only when work exists.
5. The orchestrator job checks a per-node cooldown marker.
6. If collection is allowed, it creates a privileged debug pod pinned to the target node.
7. The proven diagnostic script is reused for host collection instead of being rewritten.
8. Output is zipped and uploaded to object storage with a predictable layout.
9. Failures retry automatically and eventually land in a dead-letter queue with alerting.

## Architecture

```text
Log-producing workload
  -> log pipeline adds node_name
  -> alert groups by node_name
  -> webhook relay validates request
  -> queue receives node collection task
  -> Kubernetes ScaledJob starts orchestrator
  -> orchestrator checks cooldown
  -> privileged debug pod collects host evidence
  -> bundle uploaded to object storage
  -> DLQ and alarm catch unattended failures
```

## Key Design Decisions

The alert needed the node name as structured data, not as text buried inside a log line. I added the Kubernetes node name as a bounded-cardinality log label so the alert payload could carry the exact node that needed collection.

The collection script was already proven, so I reused its host-level diagnostic logic unchanged. The automation changed how the script was triggered and where the output went, not what evidence it collected.

The worker runs as a normal Kubernetes job. Only the short-lived debug pod is privileged and node-pinned. That keeps the orchestrator's permissions narrower and makes the risky part explicit, temporary, and scoped.

The queue decouples alert delivery from collection. If Kubernetes or the cloud API is temporarily slow, the alert relay can still accept work and the collector can retry independently.

The cooldown marker avoids repeated privileged collections for the same node during a flapping incident. This keeps the system useful during noisy periods instead of turning the automation into another source of load.

## Reliability Controls

The automation has explicit failure handling:

- Bad webhook secrets are rejected.
- Malformed payloads do not reach the queue.
- Non-firing alert states are ignored.
- Missing node names are ignored and logged.
- Collection failures leave the message visible for retry.
- Repeated failures move to a dead-letter queue.
- The dead-letter queue has an alarm so unattended automation failures are visible.
- Object storage lifecycle rules expire temporary debug data after a defined retention window.

## Security And Privacy Considerations

The public endpoint does not expose collection controls directly. It only accepts alert-shaped events with a shared secret. The queued message contains the minimum required data: the node name and firing timestamp.

Kubernetes permissions are scoped to a dedicated namespace. Cloud permissions are scoped to the queue and the object-storage prefix used for diagnostic bundles. The design avoids using a human's personal kubeconfig for automated privileged actions.

For public writing, I avoid exposing:

- Client names or internal organization names
- Internal domains
- Cloud account IDs
- Bucket names
- Ticket numbers
- Exact repository paths
- Private namespace names
- Real node names
- Vendor support case identifiers

## Outcome

The result is a faster and more consistent investigation loop. When the alert fires, the system can collect evidence while it is still fresh, store it in a known location, and surface automation failures through the normal incident channels.

The biggest improvement was not just saving a few manual commands. It converted a fragile, memory-based operational process into a repeatable reliability workflow with queueing, retries, cooldown, scoped permissions, and observable failure modes.

## Technologies Used

- Kubernetes
- Amazon EKS
- Grafana
- Loki
- Terraform
- Lambda-style webhook relay
- SQS-style queueing
- KEDA ScaledJobs
- Object storage
- Bash diagnostics
- Python relay logic
- IAM and Kubernetes RBAC

## Portfolio Version

I would describe this project as:

> Designed an alert-driven Kubernetes node diagnostic automation that enriches log alerts with node context, triggers queue-backed collection jobs, runs scoped privileged debug pods, uploads evidence bundles to object storage, and uses cooldowns, retries, DLQ alerting, and least-privilege access to make incident evidence collection fast and reliable.
