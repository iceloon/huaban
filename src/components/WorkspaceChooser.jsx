/* React and the theme components come from the existing client runtime.
 * Keeping the view separate from the storage controller makes it testable
 * without browser permissions or an existing workspace. */
const localHelp = '选择一个本地文件夹作为创作空间。画布、图片、视频、文本都会以文件形式保存在你的本地，安全可靠';

export function WorkspaceChooser({ state, onChoose, onReauthorize, onRetry }, { h, Background, Button, Icon, icons }) {
  const { status, serverMode, name, message, canChooseFolder } = state;
  const title = {
    checking: '正在检查工作空间',
    loading: `正在打开“${name}”`,
    'permission-required': '重新授权工作空间',
    failed: '工作空间无法打开',
  }[status] ?? (serverMode ? '正在准备工作空间' : '选择你的工作空间');
  const background = <Background className="workspace-v23-first-run__background" aria-hidden="true"
    dotRadius={1.5} dotSpacing={14} bulgeStrength={67} glowRadius={160} sparkle={false}
    waveAmplitude={0} cursorRadius={500} cursorForce={0.1} bulgeOnly
    gradientFrom="#D4D4D4" gradientTo="#BEBEBE" glowColor="#120F17" />;
  if (status === 'checking') return <main className="workspace-v23-first-run workspace-v23-first-run--checking">{background}</main>;

  function folderButton(label, onClick) {
    return <Button type="button" size="lg" className="workspace-v23-first-run__primary" onClick={onClick}>
      <Icon icon={icons.folder} size={18} strokeWidth={1.8} />{label}
    </Button>;
  }
  return <main className="workspace-v23-first-run">
    {background}
    <section className="workspace-v23-first-run__content" aria-labelledby="workspace-title">
      <div className="workspace-v23-first-run__icon" aria-hidden="true"><Icon icon={icons.folder} size={30} strokeWidth={1.6} /></div>
      <div className="workspace-v23-first-run__copy">
        <h1 id="workspace-title">{title}</h1>
        {status === 'failed' ? <p role="alert">{message}</p>
          : status === 'loading' ? <p role="status">{serverMode ? '正在初始化项目与画布目录。' : '正在初始化本地项目与画布目录。'}</p>
          : !serverMode ? <p>{localHelp}</p>
          : status !== 'permission-required' ? <p>正在准备服务器工作空间。</p> : null}
      </div>
      {!serverMode && !['loading', 'failed', 'permission-required'].includes(status) &&
        <div className="workspace-v23-first-run__types" aria-label="支持的文件类型">
          {Object.entries(icons.files).map(([suffix, icon]) => <span key={suffix}><Icon icon={icon} size={16} strokeWidth={1.7} />{suffix}</span>)}
        </div>}
      {status === 'unselected' && folderButton(serverMode ? '初始化工作空间' : '选择文件夹', onChoose)}
      {status === 'permission-required' && folderButton('重新授权此工作空间', onReauthorize)}
      {status === 'failed' && <div className="workspace-v23-first-run__recovery">
        {canChooseFolder !== false && !serverMode ? folderButton('重新选择工作空间文件夹', onChoose)
          : <Button type="button" size="lg" className="workspace-v23-first-run__primary" onClick={onRetry}>重连服务器工作空间</Button>}
        <Button type="button" size="lg" variant="outline" onClick={onRetry}>重试</Button>
      </div>}
    </section>
  </main>;
}
