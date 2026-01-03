import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        address: '',
        role: 'user'
    });
    const { register } = useAuth();
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const success = await register(formData);
        if (success) {
            navigate('/login');
        }
        setIsSubmitting(false);
    };

    return (
        <div className="container flex justify-center items-center" style={{ minHeight: 'calc(100vh - 80px)', padding: '2rem 0' }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card"
                style={{ width: '100%', maxWidth: '500px' }}
            >
                <h2 className="text-3xl text-center mb-4">Create Account</h2>
                <p className="text-muted text-center mb-4">Join to secure your digital life</p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label className="text-sm block mb-1">Full Name</label>
                        <input
                            name="name"
                            type="text"
                            className="input"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label className="text-sm block mb-1">Email</label>
                        <input
                            name="email"
                            type="email"
                            className="input"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label className="text-sm block mb-1">Password</label>
                        <input
                            name="password"
                            type="password"
                            className="input"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="flex gap-4">
                        <div className="w-full">
                            <label className="text-sm block mb-1">Phone</label>
                            <input
                                name="phone"
                                type="text"
                                className="input"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm block mb-1">Address</label>
                        <textarea
                            name="address"
                            className="input"
                            value={formData.address}
                            onChange={handleChange}
                            rows="2"
                            required
                        />
                    </div>

                    <button type="submit" className="btn w-full mt-4" disabled={isSubmitting}>
                        {isSubmitting ? 'Creating account...' : 'Sign Up'}
                    </button>
                </form>

                <p className="text-center mt-4 text-muted" style={{ fontSize: '0.875rem' }}>
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Register;
