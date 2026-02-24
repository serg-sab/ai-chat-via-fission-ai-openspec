import { prisma } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Users, Activity, AlertTriangle } from "lucide-react";

async function getStats() {
  const [userCount, conversationCount, messageCount, reportCount] = await Promise.all([
    prisma.user.count(),
    prisma.conversation.count({ where: { deletedAt: null } }),
    prisma.message.count(),
    prisma.report.count(),
  ]);

  const recentMessages = await prisma.message.findMany({
    where: { role: "assistant" },
    orderBy: { createdAt: "desc" },
    take: 100,
    select: { metadata: true },
  });

  let totalTokens = 0;
  let totalLatency = 0;
  let count = 0;

  for (const msg of recentMessages) {
    const meta = msg.metadata as { inputTokens?: number; outputTokens?: number; latencyMs?: number } | null;
    if (meta) {
      totalTokens += (meta.inputTokens || 0) + (meta.outputTokens || 0);
      if (meta.latencyMs) {
        totalLatency += meta.latencyMs;
        count++;
      }
    }
  }

  const avgLatency = count > 0 ? Math.round(totalLatency / count) : 0;

  return {
    userCount,
    conversationCount,
    messageCount,
    reportCount,
    totalTokens,
    avgLatency,
  };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard Overview</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.userCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Conversations</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.conversationCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Messages</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.messageCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Reports</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.reportCount}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Token Usage (Last 100 responses)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalTokens.toLocaleString()}</div>
            <p className="text-sm text-muted-foreground">
              Estimated cost: ${((stats.totalTokens / 1000) * 0.002).toFixed(4)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Average Latency</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.avgLatency}ms</div>
            <p className="text-sm text-muted-foreground">
              Based on last 100 responses
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
