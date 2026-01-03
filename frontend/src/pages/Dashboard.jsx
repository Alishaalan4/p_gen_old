import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Copy, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const { user, generatePassword } = useAuth();
    const [password, setPassword] = useState('');
    const [length, setLength] = useState(12);
    const [options, setOptions] = useState({
        useCapital: true,
        useDigits: true,
        useSymbols: true,
    });
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        setLoading(true);
        try {
            const newPassword = await generatePassword({
                length,
                ...options
            });
            setPassword(newPassword);
        } catch (error) {
            console.error(error);
        }
        setLoading(false);
    };

    const copyToClipboard = () => {
        if (!password) return;
        navigator.clipboard.writeText(password);
        toast.success('Copied to clipboard!');
    };

    const toggleOption = (key) => {
        setOptions(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div className="flex flex-col items-center gap-4 mb-8">
                <h1 className="text-3xl font-bold"
                    style={{
                        background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '0.5rem'
                    }}>
                    Password Generator
                </h1>
                <p className="text-muted">Create strong, secure passwords instantly.</p>
            </div>

            <motion.div
                layout
                className="card"
                style={{ maxWidth: '600px', margin: '0 auto' }}
            >
                {/* Password Display */}
                <div className="relative mb-6">
                    <div className="password-display-container">
                        <span className="password-text" style={{ color: password ? 'var(--text-color)' : 'var(--text-muted)' }}>
                            {password || 'Click Generate'}
                        </span>

                        <button
                            onClick={copyToClipboard}
                            className="copy-btn"
                            title="Copy to clipboard"
                            disabled={!password}
                        >
                            <Copy size={20} />
                        </button>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex flex-col gap-6">
                    {/* Length Slider */}
                    {/* Length Slider */}
                    <div className="length-slider-container">
                        <div className="flex justify-between mb-4">
                            <label className="font-medium text-lg">Password Length</label>
                            <span className="text-primary font-bold text-xl">{length}</span>
                        </div>
                        <input
                            type="range"
                            min="6"
                            max="32"
                            value={length}
                            onChange={(e) => setLength(Number(e.target.value))}
                            style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--primary-color)', height: '8px' }}
                        />
                    </div>

                    {/* Options */}
                    <div className="option-group">
                        <label className="option-card">
                            <input
                                type="checkbox"
                                checked={options.useCapital}
                                onChange={() => toggleOption('useCapital')}
                            />
                            <span>Uppercase (A-Z)</span>
                        </label>

                        <label className="option-card">
                            <input
                                type="checkbox"
                                checked={options.useDigits}
                                onChange={() => toggleOption('useDigits')}
                            />
                            <span>Numbers (0-9)</span>
                        </label>

                        <label className="option-card">
                            <input
                                type="checkbox"
                                checked={options.useSymbols}
                                onChange={() => toggleOption('useSymbols')}
                            />
                            <span>Symbols (!@#$)</span>
                        </label>
                    </div>

                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        className="btn w-full"
                        style={{ height: '54px', fontSize: '1.125rem', marginTop: '1rem', boxShadow: '0 4px 14px 0 rgba(99, 102, 241, 0.39)' }}
                    >
                        {loading ? <RefreshCw className="animate-spin" /> : 'Generate Secure Password'}
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default Dashboard;
