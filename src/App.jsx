import React, { useState, useEffect } from 'react';

import { QQ_NUMBER, QQ_GROUP_URL, QQ_IMAGE, QQ_NAME, BACKUP_QQ_GROUPS, REDIRECT_URL, ACCESS_PASSWORD } from './Config';

import './index.css';

import faviconImg from '../public/image-favicon.png';
import appReleaseApk from '../public/app-release.apk';

// ---------- 内联图标组件 ----------
function QQIcon({ size = 18, color = 'currentColor', strokeWidth = 1.8, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2.5c-2.76 0-5 2.24-5 5 0 .45.07.88.18 1.28C5.66 9.3 4.5 11.39 4.5 13.8c0 2.1.75 4.02 2 5.52-.24.56-.49 1.26-.72 2.02 1.45-.25 2.95-.8 4.26-1.6.63.19 1.31.3 1.96.3.65 0 1.33-.11 1.96-.3 1.31.8 2.81 1.35 4.26 1.6-.23-.76-.48-1.46-.72-2.02 1.25-1.5 2-3.42 2-5.52 0-2.41-1.16-4.5-2.68-5.02.11-.4.18-.83.18-1.28 0-2.76-2.24-5-5-5z" />
      <circle cx="9.5" cy="9" r="1.05" fill={color} stroke="none" />
      <circle cx="14.5" cy="9" r="1.05" fill={color} stroke="none" />
      <path d="M10.3 12.3 Q12 13.7 13.7 12.3" />
    </svg>
  );
}

function LockIcon({ size = 18, color = 'currentColor', strokeWidth = 2, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth} {...props}>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function CopyIcon({ size = 18, color = 'currentColor', strokeWidth = 2, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function ChevronRightIcon({ size = 18, color = 'currentColor', strokeWidth = 2, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function ArrowLeftIcon({ size = 18, color = 'currentColor', strokeWidth = 2, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

function ExternalLinkIcon({ size = 18, color = 'currentColor', strokeWidth = 2, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function DownloadIcon({ size = 18, color = 'currentColor', strokeWidth = 2, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function StarIcon({ size = 18, color = 'currentColor', ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color} {...props}>
      <path d="M12 2l2.9 6.26 6.85.72-5.12 4.6 1.47 6.72L12 16.9l-6.1 3.4 1.47-6.72-5.12-4.6 6.85-.72L12 2z" />
    </svg>
  );
}

function HeartIcon({ size = 18, color = 'currentColor', ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color} {...props}>
      <path d="M12 21s-7.5-4.6-10-9.1C.4 8.7 2.2 5 5.7 5c2 0 3.6 1.1 4.6 2.6l.7 1 .7-1C12.7 6.1 14.3 5 16.3 5c3.5 0 5.3 3.7 3.7 6.9C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}
// ---------- 图标组件结束 ----------

const AUTH_STORAGE_KEY = 'picvi_pwd_authed';

function App() {
  const [alreadyAuthed] = useState(() => {
    try {
      return localStorage.getItem(AUTH_STORAGE_KEY) === ACCESS_PASSWORD;
    } catch (err) {
      return false;
    }
  });

  const [activeTab, setActiveTab] = useState('password');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [showBackupList, setShowBackupList] = useState(false);
  const [copiedBackupIdx, setCopiedBackupIdx] = useState(null);
  const [showDownloadTip, setShowDownloadTip] = useState(false);

  const handleVerify = (e) => {
    e.preventDefault();
    if (password === ACCESS_PASSWORD) {
      setError('');
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, ACCESS_PASSWORD);
      } catch (err) {
      }
      window.location.href = REDIRECT_URL;
    } else {
      setError('密码错误，请重试');
    }
  };

  const copyQQ = () => {
    navigator.clipboard.writeText(QQ_NUMBER);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const joinQQGroup = () => {
    window.open(QQ_GROUP_URL, '_blank');
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setShowBackupList(false);
  };

  const copyBackupQQ = (number, idx) => {
    navigator.clipboard.writeText(number);
    setCopiedBackupIdx(idx);
    setTimeout(() => setCopiedBackupIdx(null), 2000);
  };

  const joinBackupQQGroup = (groupUrl) => {
    window.open(groupUrl, '_blank');
  };

  const isAndroid = () => {
    return /android/i.test(navigator.userAgent);
  };

  const handleDownloadApp = () => {
    if (isAndroid()) {
      const link = document.createElement('a');
      link.href = appReleaseApk;
      link.download = 'app-release.apk';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setShowDownloadTip(true);
    }
  };

  useEffect(() => {
    if (alreadyAuthed) {
      window.location.replace(REDIRECT_URL);
    }
  }, [alreadyAuthed]);

  if (alreadyAuthed) return null;

  return (
    <div className="cos-page">
      {/* 背景：网点 + 漂浮星尘 */}
      <div className="cos-bg" aria-hidden="true">
        <span className="cos-blob blob-pink"></span>
        <span className="cos-blob blob-blue"></span>
        <span className="cos-blob blob-yellow"></span>
        <span className="cos-star s1">✦</span>
        <span className="cos-star s2">✧</span>
        <span className="cos-star s3">✦</span>
        <span className="cos-star s4">✧</span>
        <span className="cos-star s5">✦</span>
      </div>

      <div className="cos-shell">
        {/* 标题区：漫画对话框 */}
        <header className="cos-hero">
          <div className="cos-badge">
            <span className="cos-badge-ring"></span>
            <img src={faviconImg} alt="Picvi Logo" />
            <StarIcon className="cos-badge-star" size={30} color="#fff45e" />
          </div>
          <div className="cos-title-wrap">
            <span className="cos-ribbon">COSPLAY × 秘密基地</span>
            <h1 className="cos-title" data-text="Picvi">Picvi</h1>
          </div>
          <p className="cos-slogan">
            <HeartIcon size={14} color="#ff5c9a" />
            欢迎来到二次元入口，选择你的入场券吧
            <HeartIcon size={14} color="#ff5c9a" />
          </p>
        </header>

        {/* 漫画主卡片 */}
        <main className="cos-card">
          <div className="cos-card-head">
            <span className="cos-card-tag">♪ MENU ♪</span>
            <div className="cos-tabs" role="tablist">
              <button
                className={`cos-tab ${activeTab === 'password' ? 'is-active' : ''}`}
                onClick={() => switchTab('password')}
                role="tab"
                aria-selected={activeTab === 'password'}
              >
                <LockIcon size={17} />
                密码访问
              </button>
              <button
                className={`cos-tab ${activeTab === 'qq' ? 'is-active' : ''}`}
                onClick={() => switchTab('qq')}
                role="tab"
                aria-selected={activeTab === 'qq'}
              >
                <QQIcon size={17} />
                加入群聊
              </button>
            </div>
          </div>

          {/* 密码访问 */}
          {activeTab === 'password' && (
            <section className="cos-panel" key="pwd">
              <div className="cos-panel-head">
                <div className="cos-avatar">
                  <LockIcon size={34} color="#fff" />
                </div>
                <h2>密码访问</h2>
                <p>输入通行密码，开启隐藏关卡</p>
              </div>
              <form onSubmit={handleVerify} className="cos-form">
                <div className={`cos-input-wrap ${error ? 'has-error' : ''}`}>
                  <LockIcon size={18} color="#9b7bd4" />
                  <input
                    type="password"
                    className="cos-input"
                    placeholder="请输入密码…"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  />
                </div>
                {error && <p className="cos-error">✕ {error}</p>}
                <button type="submit" className="cos-btn cos-btn-main">
                  <StarIcon size={16} color="#fff" />
                  验证并进入
                  <StarIcon size={16} color="#fff" />
                </button>
              </form>
              <div className="cos-bubble-tip">
                <span>🔑 还没有密码？→ 切换到「加入群聊」找管理员领取</span>
              </div>
            </section>
          )}

          {/* 加入群聊 */}
          {activeTab === 'qq' && (
            <section className="cos-panel" key="qq">
              {!showBackupList ? (
                <>
                  <div className="cos-panel-head cos-panel-qq">
                    <div className="cos-avatar cos-avatar-qq">
                      <QQIcon size={36} color="#fff" strokeWidth={1.5} />
                    </div>
                    <h2>{QQ_NAME}</h2>
                    <p>扫码加入 QQ 群，获取通行密码</p>
                  </div>

                  <div className="cos-polaroid">
                    <span className="cos-tape tape-left"></span>
                    <span className="cos-tape tape-right"></span>
                    <img src={QQ_IMAGE} alt="QQ群二维码" />
                    <p>长按 / 截图保存，在 QQ 中扫一扫加入</p>
                  </div>

                  <div className="cos-ticket">
                    <span className="cos-ticket-label">QQ 群号</span>
                    <span className="cos-ticket-num">{QQ_NUMBER}</span>
                  </div>

                  <div className="cos-actions">
                    <button className="cos-btn cos-btn-main" onClick={joinQQGroup}>
                      <ExternalLinkIcon size={17} />
                      进入 QQ 群聊
                    </button>
                    <button className="cos-btn cos-btn-ghost" onClick={copyQQ}>
                      <CopyIcon size={17} />
                      {copied ? '已复制 ✓' : '复制群号'}
                    </button>
                  </div>

                  <button className="cos-backup-entry" onClick={() => setShowBackupList(true)}>
                    <span>群满了？戳我看备用群</span>
                    <ChevronRightIcon size={18} />
                  </button>

                  <div className="cos-bubble-tip">
                    <span>💡 入群后请说明来意，管理员会尽快回复哦</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="cos-panel-head cos-panel-backup">
                    <button className="cos-back-btn" onClick={() => setShowBackupList(false)}>
                      <ArrowLeftIcon size={15} />
                      返回主群
                    </button>
                    <h2>备用 QQ 群</h2>
                    <p>主群满员时，pick 一个备用群吧</p>
                  </div>

                  <div className="cos-backup-list">
                    {BACKUP_QQ_GROUPS.map((group, idx) => (
                      <div className="cos-backup-item" key={idx}>
                        <div className="cos-backup-info">
                          <div className="cos-backup-avatar">
                            <QQIcon size={20} color="#fff" />
                          </div>
                          <div>
                            <h3>{QQ_NAME}</h3>
                            <span>群号：{group.number}</span>
                          </div>
                        </div>
                        <div className="cos-backup-actions">
                          <button
                            className="cos-btn cos-btn-main cos-btn-sm"
                            onClick={() => joinBackupQQGroup(group.groupUrl)}
                          >
                            <ExternalLinkIcon size={14} />
                            加入
                          </button>
                          <button
                            className="cos-btn cos-btn-ghost cos-btn-sm"
                            onClick={() => copyBackupQQ(group.number, idx)}
                          >
                            <CopyIcon size={14} />
                            {copiedBackupIdx === idx ? '已复制' : '复制'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="cos-bubble-tip">
                    <span>💡 所有群密码通用，加入任意一个即可</span>
                  </div>
                </>
              )}
            </section>
          )}

          {/* 下载 APP */}
          <button className="cos-download" onClick={handleDownloadApp}>
            <DownloadIcon size={20} />
            下载 APP
            <span className="cos-download-tag">NEW!</span>
          </button>
        </main>

        <footer className="cos-footer">
          <p>&copy; 2026 Picvi · 请通过正规渠道获取访问方式</p>
        </footer>
      </div>

      {/* 非 Android 提示弹窗 */}
      {showDownloadTip && (
        <div className="cos-modal-mask" onClick={() => setShowDownloadTip(false)}>
          <div className="cos-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cos-modal-icon">
              <DownloadIcon size={32} color="#ff5c9a" strokeWidth={1.8} />
            </div>
            <h3>暂不支持哦～</h3>
            <p>开发中，暂无安装包，请使用安卓设备下载</p>
            <button className="cos-btn cos-btn-main" onClick={() => setShowDownloadTip(false)}>
              我知道了
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export default App;
