import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  generateContent,
  generateImage,
  fetchHistory,
  fetchMe,
} from '../../api/generate';
import { getUser, logout } from '../../api/auth';
import { NAV_ITEMS } from './navItems';
import Sidebar from './Sidebar';
import TopHeader from './TopHeader';
import DashboardHome from './DashboardHome';
import GeneratePanel from './GeneratePanel';
import HistoryPanel from './HistoryPanel';
import HistoryDetailModal from './HistoryDetailModal';
import UpgradePanel from './UpgradePanel';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(getUser());
  const [section, setSection] = useState('dashboard');
  const [textPrompt, setTextPrompt] = useState('');
  const [imagePrompt, setImagePrompt] = useState('');
  const [tone, setTone] = useState('professional');
  const [platform, setPlatform] = useState('linkedin');
  const [imageStyle, setImageStyle] = useState('realistic');
  const [autoEnhance, setAutoEnhance] = useState(true);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loadingType, setLoadingType] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [me, items] = await Promise.all([fetchMe(), fetchHistory()]);
        if (cancelled) return;
        setUser(me);
        localStorage.setItem('cf_user', JSON.stringify(me));
        setHistory(items);
      } catch (err) {
        if (err?.response?.status === 401) {
          logout();
          navigate('/login');
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  function handleSection(id) {
    setSection(id);
    setResult(null);
    setError('');
    setSidebarOpen(false);
  }

  async function handleGenerate(e, type) {
    e.preventDefault();
    if (loadingType) return;
    setError('');
    setResult(null);
    setCopied(false);

    const currentPrompt = type === 'text' ? textPrompt : imagePrompt;
    const trimmed = currentPrompt.trim();
    if (trimmed.length < 3) {
      setError('Please enter a prompt with at least 3 characters.');
      return;
    }

    setLoadingType(type);
    try {
      const data =
        type === 'text'
          ? await generateContent(trimmed, { tone, platform })
          : await generateImage(trimmed, { style: imageStyle, autoEnhance });
      setResult(data);
      setUser((u) => (u ? { ...u, credits: data.credits } : u));
      if (type === 'text') setTextPrompt('');
      else setImagePrompt('');
      const items = await fetchHistory();
      setHistory(items);
    } catch (err) {
      const status = err?.response?.status;
      const message = err?.response?.data?.message || 'Generation failed';
      if (status === 401) {
        logout();
        navigate('/login');
        return;
      }
      setError(message);
    } finally {
      setLoadingType(null);
    }
  }

  function handleLogout() {
    logout();
    navigate('/login');
  }

  function handleCopy() {
    if (!result || result.type !== 'text') return;
    navigator.clipboard.writeText(result.output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function viewItem(item) {
    setSelectedItem(item);
  }

  function useItemPrompt(item) {
    setSection(item.type);
    if (item.type === 'text') setTextPrompt(item.prompt);
    else setImagePrompt(item.prompt);
    setResult(null);
    setError('');
    setSelectedItem(null);
    setSidebarOpen(false);
  }

  const credits = user?.credits ?? 0;
  const activeNav = NAV_ITEMS.find((n) => n.id === section);
  const insufficient =
    activeNav?.cost !== undefined && credits < activeNav.cost;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        section={section}
        onSection={handleSection}
        user={user}
        credits={credits}
        onLogout={handleLogout}
      />

      <div className="lg:pl-72">
        <TopHeader
          title={activeNav?.label || 'Dashboard'}
          credits={credits}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        <main className="px-4 py-8 sm:px-6 lg:px-10">
          {section === 'dashboard' && (
            <DashboardHome
              user={user}
              credits={credits}
              history={history}
              onPick={viewItem}
              onGo={handleSection}
            />
          )}

          {(section === 'text' || section === 'image') && (
            <GeneratePanel
              type={section}
              prompt={section === 'text' ? textPrompt : imagePrompt}
              setPrompt={section === 'text' ? setTextPrompt : setImagePrompt}
              tone={tone}
              setTone={setTone}
              platform={platform}
              setPlatform={setPlatform}
              imageStyle={imageStyle}
              setImageStyle={setImageStyle}
              autoEnhance={autoEnhance}
              setAutoEnhance={setAutoEnhance}
              loading={loadingType === section}
              busy={loadingType !== null && loadingType !== section}
              error={error}
              insufficient={insufficient}
              result={result}
              copied={copied}
              onSubmit={(e) => handleGenerate(e, section)}
              onCopy={handleCopy}
            />
          )}

          {section === 'history' && (
            <HistoryPanel history={history} onPick={viewItem} />
          )}

          {section === 'upgrade' && (
            <UpgradePanel
              user={user}
              onUserUpdate={(u) => {
                setUser(u);
                localStorage.setItem('cf_user', JSON.stringify(u));
              }}
            />
          )}
        </main>
      </div>

      <HistoryDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onUsePrompt={useItemPrompt}
      />
    </div>
  );
}

export default Dashboard;
