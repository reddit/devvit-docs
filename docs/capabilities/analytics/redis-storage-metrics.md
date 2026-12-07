# Redis Storage Metrics

These metrics help developers track Redis storage growth, spot unusually high usage, and identify installations that may need attention.
From the Performance tab, you can view Redis usage from daily snapshots of completed UTC days. This displays historical data, not live usage, and days without a snapshot are omitted.

![redis-metrics](../../assets/analytics/redis-usage-metrics.png)

This view includes a **Global Redis** summary and a **Redis usage by installation** list. Each installation row shows:  

- The latest snapshot date
- Usage as a percentage
- Used storage compared with its capacity

You can select an installation to view its usage over time.

If the Global Redis summary says “**No data in the last 30 days**,” there are no recent snapshots to display for that summary.
