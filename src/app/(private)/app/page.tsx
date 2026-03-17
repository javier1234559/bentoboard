import { BentoIntroHeader } from "@/component/bentoboard/intro-header";
import { SectionHeader } from "@/component/bentoboard/section-header";
import { BriefWidget } from "@/component/bentoboard/widgets/brief-widget";
import { CallsWidget } from "@/component/bentoboard/widgets/calls-widget";
import { HeadlinesWidget } from "@/component/bentoboard/widgets/headlines-widget";
import { InboxWidget } from "@/component/bentoboard/widgets/inbox-widget";
import { IssuesWidget } from "@/component/bentoboard/widgets/issues-widget";
import { LocalWidget } from "@/component/bentoboard/widgets/local-widget";
import { MediaWidget } from "@/component/bentoboard/widgets/media-widget";
import { NetworkWidget } from "@/component/bentoboard/widgets/network-widget";
import { ScheduleWidget } from "@/component/bentoboard/widgets/schedule-widget";
import { SlackWidget } from "@/component/bentoboard/widgets/slack-widget";
import { TasksWidget } from "@/component/bentoboard/widgets/tasks-widget";

export default function BentoBoardPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-[1280px] px-6 pb-12 pt-10">
        <BentoIntroHeader />

        <SectionHeader title="OVERVIEW & PLANNING" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-4">
            <BriefWidget />
          </div>
          <div className="md:col-span-4">
            <TasksWidget />
          </div>
          <div className="md:col-span-4">
            <ScheduleWidget />
          </div>
        </div>

        <SectionHeader title="COMMUNICATIONS" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-3">
            <InboxWidget />
          </div>
          <div className="md:col-span-3">
            <SlackWidget />
          </div>
          <div className="md:col-span-3">
            <IssuesWidget />
          </div>
          <div className="md:col-span-3">
            <NetworkWidget />
          </div>
        </div>

        <SectionHeader title="INFORMATION & UTILITIES" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-3">
            <HeadlinesWidget />
          </div>
          <div className="md:col-span-3">
            <MediaWidget />
          </div>
          <div className="md:col-span-3">
            <CallsWidget />
          </div>
          <div className="md:col-span-3">
            <LocalWidget />
          </div>
        </div>
      </div>
    </main>
  );
}
