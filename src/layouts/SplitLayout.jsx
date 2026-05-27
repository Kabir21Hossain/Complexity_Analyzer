import { Panel, Group, Separator } from 'react-resizable-panels';
import clsx from 'clsx';

export default function SplitLayout({ left, right, direction = 'horizontal' }) {
  return (
    <Group direction={direction} className="h-full w-full">
      <Panel defaultSize={60} minSize={35} maxSize={75} className="flex flex-col min-h-0 min-w-0">
        <div className="flex h-full w-full min-w-0 flex-col">{left}</div>
      </Panel>

      <Separator
        className={clsx(
          'w-1.5 bg-white/5 hover:bg-cyan-500/30 transition-colors',
          'flex items-center justify-center group'
        )}
      >
        <div className="h-12 w-0.5 rounded-full bg-white/10 group-hover:bg-cyan-400/50 transition-colors" />
      </Separator>

      <Panel defaultSize={40} minSize={25} maxSize={65} className="flex flex-col min-h-0 min-w-0 border-l border-white/5">
        <div className="flex h-full w-full min-w-0 flex-col">{right}</div>
      </Panel>
    </Group>
  );
}
