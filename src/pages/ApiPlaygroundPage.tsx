import { useState, useEffect } from 'react';
import { Play, Loader2, Clock, Copy, Check, ChevronDown, ChevronUp, Zap, Globe, AlertCircle } from 'lucide-react';
import { supabase, type ApiDemo } from '../lib/supabase';

interface ApiResult {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  body: string;
  duration: number;
}

const BUILT_IN_APIS: ApiDemo[] = [
  {
    id: 'builtin-joke',
    name: 'Random Dad Joke',
    description: 'Fetches a random dad joke from the icanhazdadjoke API.',
    method: 'GET',
    endpoint_url: 'https://icanhazdadjoke.com/',
    default_headers: { Accept: 'application/json' },
    default_body: '',
    category: 'Fun',
    is_active: true,
    created_at: '',
  },
  {
    id: 'builtin-activity',
    name: 'Random Activity',
    description: 'Get a random activity suggestion from the Bored API.',
    method: 'GET',
    endpoint_url: 'https://bored-api.appbrewery.com/random',
    default_headers: {},
    default_body: '',
    category: 'Fun',
    is_active: true,
    created_at: '',
  },
  {
    id: 'builtin-catfact',
    name: 'Cat Fact',
    description: 'Fetches a random cat fact.',
    method: 'GET',
    endpoint_url: 'https://catfact.ninja/fact',
    default_headers: {},
    default_body: '',
    category: 'Fun',
    is_active: true,
    created_at: '',
  },
  {
    id: 'builtin-ip',
    name: 'My IP Info',
    description: 'Returns your public IP address and geolocation data.',
    method: 'GET',
    endpoint_url: 'https://ipapi.co/json/',
    default_headers: {},
    default_body: '',
    category: 'Utility',
    is_active: true,
    created_at: '',
  },
  {
    id: 'builtin-uuid',
    name: 'Generate UUID',
    description: 'Generates a random UUID using httpbin.',
    method: 'GET',
    endpoint_url: 'https://httpbin.org/uuid',
    default_headers: {},
    default_body: '',
    category: 'Utility',
    is_active: true,
    created_at: '',
  },
  {
    id: 'builtin-post-echo',
    name: 'POST Echo',
    description: 'Sends a POST request and echoes back whatever you send. Great for testing.',
    method: 'POST',
    endpoint_url: 'https://httpbin.org/post',
    default_headers: { 'Content-Type': 'application/json' },
    default_body: JSON.stringify({ message: 'Hello from API Playground!', timestamp: new Date().toISOString() }, null, 2),
    category: 'Utility',
    is_active: true,
    created_at: '',
  },
  {
    id: 'builtin-users',
    name: 'Sample Users',
    description: 'Fetches a list of sample users from JSONPlaceholder.',
    method: 'GET',
    endpoint_url: 'https://jsonplaceholder.typicode.com/users',
    default_headers: {},
    default_body: '',
    category: 'Data',
    is_active: true,
    created_at: '',
  },
  {
    id: 'builtin-posts',
    name: 'Sample Posts',
    description: 'Fetches sample blog posts from JSONPlaceholder.',
    method: 'GET',
    endpoint_url: 'https://jsonplaceholder.typicode.com/posts?_limit=5',
    default_headers: {},
    default_body: '',
    category: 'Data',
    is_active: true,
    created_at: '',
  },
];

const METHOD_COLORS: Record<string, string> = {
  GET: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
  POST: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  PUT: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  PATCH: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300',
  DELETE: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
};

export function ApiPlaygroundPage() {
  const [dbApis, setDbApis] = useState<ApiDemo[]>([]);
  const [selectedApi, setSelectedApi] = useState<ApiDemo | null>(null);
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('');
  const [headers, setHeaders] = useState('');
  const [body, setBody] = useState('');
  const [result, setResult] = useState<ApiResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [showHeaders, setShowHeaders] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    fetchApis();
  }, []);

  async function fetchApis() {
    const { data } = await supabase
      .from('api_demos')
      .select('*')
      .eq('is_active', true)
      .order('category');

    if (data && data.length > 0) {
      setDbApis(data);
    }
  }

  const allApis = [...dbApis, ...BUILT_IN_APIS];
  const categories = Array.from(new Set(allApis.map(a => a.category)));

  function selectApi(api: ApiDemo) {
    setSelectedApi(api);
    setMethod(api.method);
    setUrl(api.endpoint_url);
    setHeaders(
      Object.keys(api.default_headers).length > 0
        ? JSON.stringify(api.default_headers, null, 2)
        : ''
    );
    setBody(api.default_body);
    setResult(null);
    setError('');
  }

  async function executeRequest() {
    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    const startTime = performance.now();

    try {
      let parsedHeaders: Record<string, string> = {};
      if (headers.trim()) {
        parsedHeaders = JSON.parse(headers);
      }

      const fetchOptions: RequestInit = {
        method,
        headers: parsedHeaders,
      };

      if (method !== 'GET' && method !== 'HEAD' && body.trim()) {
        fetchOptions.body = body;
      }

      const proxyUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/api-proxy`;
      const response = await fetch(proxyUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          url: url.trim(),
          method,
          headers: parsedHeaders,
          body: method !== 'GET' && method !== 'HEAD' ? body : undefined,
        }),
      });

      const duration = Math.round(performance.now() - startTime);
      const responseData = await response.json();

      if (responseData.error) {
        setError(responseData.error);
      } else {
        setResult({
          status: responseData.status || response.status,
          statusText: responseData.statusText || response.statusText,
          headers: responseData.headers || {},
          body: typeof responseData.body === 'string'
            ? responseData.body
            : JSON.stringify(responseData.body, null, 2),
          duration,
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setLoading(false);
    }
  }

  function copyResult() {
    if (result) {
      navigator.clipboard.writeText(result.body);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  function getStatusColor(status: number) {
    if (status >= 200 && status < 300) return 'text-emerald-600 dark:text-emerald-400';
    if (status >= 300 && status < 400) return 'text-amber-600 dark:text-amber-400';
    return 'text-red-600 dark:text-red-400';
  }

  function formatJson(str: string) {
    try {
      return JSON.stringify(JSON.parse(str), null, 2);
    } catch {
      return str;
    }
  }

  return (
    <main className="min-h-screen pt-24 pb-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              API Playground
            </h1>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Test and explore various APIs in real-time. Select a pre-configured API or enter your own endpoint.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 overflow-hidden sticky top-24">
                <div className="p-4 border-b border-gray-100 dark:border-gray-700">
                  <h2 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <Zap className="w-4 h-4 text-blue-600" />
                    Available APIs
                  </h2>
                </div>

                <div className="p-3 space-y-1 max-h-[60vh] overflow-y-auto">
                  {categories.map(category => {
                    const categoryApis = allApis.filter(a => a.category === category);
                    const isOpen = activeCategory === category;
                    return (
                      <div key={category}>
                        <button
                          onClick={() => setActiveCategory(isOpen ? null : category)}
                          className="w-full flex items-center justify-between px-3 py-2 text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                        >
                          <span className="uppercase tracking-wider text-xs">{category}</span>
                          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                        {isOpen && categoryApis.map(api => (
                          <button
                            key={api.id}
                            onClick={() => selectApi(api)}
                            className={`w-full text-left px-3 py-3 rounded-xl transition-all duration-200 ${
                              selectedApi?.id === api.id
                                ? 'bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700'
                                : 'hover:bg-gray-50 dark:hover:bg-gray-700/50 border border-transparent'
                            }`}
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${METHOD_COLORS[api.method] || 'bg-gray-100 text-gray-800'}`}>
                                {api.method}
                              </span>
                              <span className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                {api.name}
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 pl-0.5">
                              {api.description}
                            </p>
                          </button>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-6">
                <div className="flex flex-col sm:flex-row gap-3 mb-4">
                  <select
                    value={method}
                    onChange={e => setMethod(e.target.value)}
                    className="px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-28"
                  >
                    {['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={url}
                    onChange={e => setUrl(e.target.value)}
                    placeholder="Enter API URL..."
                    className="flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                  />
                  <button
                    onClick={executeRequest}
                    disabled={loading}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-xl font-semibold transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg shrink-0"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                    Send
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Headers (JSON)
                    </label>
                    <textarea
                      value={headers}
                      onChange={e => setHeaders(e.target.value)}
                      placeholder='{"Content-Type": "application/json"}'
                      rows={2}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm resize-none"
                    />
                  </div>

                  {method !== 'GET' && method !== 'HEAD' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Request Body
                      </label>
                      <textarea
                        value={body}
                        onChange={e => setBody(e.target.value)}
                        placeholder="Enter request body..."
                        rows={4}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm resize-none"
                      />
                    </div>
                  )}
                </div>
              </div>

              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-5 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-800 dark:text-red-300 mb-1">Request Failed</h3>
                    <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
                  </div>
                </div>
              )}

              {result && (
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 overflow-hidden">
                  <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-4">
                      <span className={`text-lg font-bold ${getStatusColor(result.status)}`}>
                        {result.status}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">{result.statusText}</span>
                      <span className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                        <Clock className="w-3.5 h-3.5" />
                        {result.duration}ms
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setShowHeaders(!showHeaders)}
                        className="px-3 py-1.5 text-xs font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        {showHeaders ? 'Hide' : 'Show'} Headers
                      </button>
                      <button
                        onClick={copyResult}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                        title="Copy response"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        )}
                      </button>
                    </div>
                  </div>

                  {showHeaders && Object.keys(result.headers).length > 0 && (
                    <div className="px-6 py-3 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                      <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                        Response Headers
                      </p>
                      <div className="space-y-1">
                        {Object.entries(result.headers).map(([key, value]) => (
                          <div key={key} className="flex gap-2 text-xs font-mono">
                            <span className="text-blue-600 dark:text-blue-400">{key}:</span>
                            <span className="text-gray-700 dark:text-gray-300">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="p-6">
                    <pre className="bg-gray-900 dark:bg-gray-950 text-gray-100 rounded-xl p-5 overflow-x-auto text-sm leading-relaxed max-h-96 border border-gray-700">
                      <code>{formatJson(result.body)}</code>
                    </pre>
                  </div>
                </div>
              )}

              {!result && !error && !loading && (
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-12 text-center">
                  <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Ready to make a request
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Select an API from the sidebar or enter your own URL and hit Send.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
