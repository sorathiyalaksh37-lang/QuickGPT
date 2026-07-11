import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';
import Loading from './Loading';

const Credits = () => {
    const { user, token, axios, setUser } = useAppContext();
    const [loading, setLoading] = useState(true);
    const [purchasing, setPurchasing] = useState(null);
    const [plans, setPlans] = useState([]);

    const fetchPlans = async () => {
        try {
            const { data } = await axios.get('/api/credit/plan', {
                headers: { Authorization: token }
            });
            if (data.success && data.plans) {
                setPlans(data.plans);
            } else {
                setPlans([
                    { _id: 'basic', name: 'Basic', price: 10, credits: 100, features: ['100 text generations', '50 image generations', 'Standard support'] },
                    { _id: 'pro', name: 'Pro', price: 20, credits: 500, features: ['500 text generations', '200 image generations', 'Priority support', 'Faster response time'] },
                    { _id: 'premium', name: 'Premium', price: 30, credits: 1000, features: ['1000 text generations', '500 image generations', '24/7 VIP support', 'Dedicated account manager'] }
                ]);
            }
        } catch (error) {
            console.error('Fetch plans error:', error);
            setPlans([
                { _id: 'basic', name: 'Basic', price: 10, credits: 100, features: ['100 text generations', '50 image generations', 'Standard support'] },
                { _id: 'pro', name: 'Pro', price: 20, credits: 500, features: ['500 text generations', '200 image generations', 'Priority support', 'Faster response time'] },
                { _id: 'premium', name: 'Premium', price: 30, credits: 1000, features: ['1000 text generations', '500 image generations', '24/7 VIP support', 'Dedicated account manager'] }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const addDemoCredits = async () => {
        if (purchasing === 'demo') {
            toast.error('Please wait, processing...');
            return;
        }
        
        setPurchasing('demo');
        const loadingToast = toast.loading('Adding demo credits...');
        
        try {
            const response = await axios.post('/api/user/add-credits', 
                { amount: 50 }, 
                { 
                    headers: { 
                        'Authorization': token,
                        'Content-Type': 'application/json'
                    } 
                }
            );
            
            if (response.data.success) {
                setUser(prev => ({ ...prev, credits: response.data.credits }));
                toast.dismiss(loadingToast);
                toast.success('🎉 50 demo credits added successfully!');
                setTimeout(() => {
                    window.location.reload();
                }, 1500);
            } else {
                toast.dismiss(loadingToast);
                toast.error(response.data.message || 'Failed to add demo credits');
            }
        } catch (error) {
            console.error('Demo credits error:', error);
            toast.dismiss(loadingToast);
            
            if (error.response) {
                toast.error(error.response.data?.message || 'Server error. Please try again.');
            } else if (error.request) {
                toast.error('Cannot connect to server. Please check your connection.');
            } else {
                toast.error('Failed to add demo credits. Please try again.');
            }
        } finally {
            setPurchasing(null);
        }
    };

    const purchasePlan = async (planId, credits, price) => {
        if (purchasing) {
            toast.error('Please wait, processing previous purchase...');
            return;
        }
        
        setPurchasing(planId);
        const loadingToast = toast.loading('Processing your purchase...');
        
        try {
            const { data } = await axios.post('/api/credit/purchase', 
                { planId }, 
                { headers: { Authorization: token }}
            );
            
            if (data.success && data.url) {
                toast.dismiss(loadingToast);
                window.location.href = data.url;
            } else if (data.success && data.credits) {
                setUser(prev => ({ ...prev, credits: data.credits }));
                toast.dismiss(loadingToast);
                toast.success(`Successfully added ${credits} credits!`);
                setTimeout(() => {
                    window.location.reload();
                }, 1500);
            } else {
                toast.dismiss(loadingToast);
                toast.error(data.message || 'Purchase failed. Please try again.');
            }
        } catch (error) {
            console.error('Purchase error:', error);
            toast.dismiss(loadingToast);
            toast.error(error.response?.data?.message || 'Payment failed. Please try again.');
        } finally {
            setPurchasing(null);
        }
    };

    useEffect(() => {
        fetchPlans();
    }, []);

    if (loading) return <Loading />;

    return (
        <div className='p-6 pt-12 xl:px-12 2xl:px-20 w-full mx-auto h-full overflow-y-scroll bg-gray-50 dark:bg-transparent'>
            <div className='max-w-7xl mx-auto'>
                <div className='text-center mb-10'>
                    <h1 className='text-3xl font-bold text-gray-800 dark:text-white mb-4'>
                        Purchase Credits
                    </h1>
                    <p className='text-gray-600 dark:text-gray-300'>
                        Current Credits: <span className='font-bold text-purple-600 dark:text-purple-400'>{user?.credits || 0}</span>
                    </p>
                    <p className='text-sm text-gray-500 dark:text-gray-400 mt-2'>
                        Each text message costs 1 credit | Image generation costs 5 credits
                    </p>
                    
                    <button
                        onClick={addDemoCredits}
                        disabled={purchasing === 'demo'}
                        className='mt-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-2 rounded-lg text-sm font-semibold transition-all disabled:opacity-50 shadow-md'
                    >
                        {purchasing === 'demo' ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Adding Credits...
                            </span>
                        ) : (
                            '🎁 Get 50 Free Demo Credits'
                        )}
                    </button>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                    {plans.map((plan) => (
                        <div 
                            key={plan._id} 
                            className={`border rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 p-6 flex flex-col relative ${
                                plan._id === 'pro' 
                                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20 ring-2 ring-purple-500' 
                                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
                            }`}
                        >
                            {plan._id === 'pro' && (
                                <div className='absolute top-0 right-0 bg-purple-500 text-white px-3 py-1 rounded-tr-lg rounded-bl-lg text-xs font-semibold'>
                                    POPULAR
                                </div>
                            )}
                            <div className='flex-1'>
                                <h3 className='text-2xl font-bold text-gray-900 dark:text-white mb-2'>
                                    {plan.name}
                                </h3>
                                <p className='text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2'>
                                    ${plan.price}
                                    <span className='text-base font-normal text-gray-600 dark:text-gray-400'> / one-time</span>
                                </p>
                                <p className='text-sm text-gray-600 dark:text-gray-300 mb-4'>
                                    Get {plan.credits} credits
                                </p>
                                <p className='text-xs text-gray-500 dark:text-gray-400 mb-6'>
                                    ${(plan.price / plan.credits).toFixed(2)} per credit
                                </p>
                                <ul className='space-y-2 mb-6'>
                                    {plan.features.map((feature, idx) => (
                                        <li key={idx} className='text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2'>
                                            <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <button
                                onClick={() => purchasePlan(plan._id, plan.credits, plan.price)}
                                disabled={purchasing !== null}
                                className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
                                    plan._id === 'pro'
                                        ? 'bg-purple-600 hover:bg-purple-700 text-white'
                                        : 'bg-gray-800 hover:bg-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600 text-white'
                                } disabled:opacity-50 disabled:cursor-not-allowed`}
                            >
                                {purchasing === plan._id ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Processing...
                                    </span>
                                ) : (
                                    'Buy Now'
                                )}
                            </button>
                        </div>
                    ))}
                </div>

                <div className='mt-12 p-6 bg-gray-100 dark:bg-gray-800/50 rounded-lg'>
                    <h3 className='font-semibold text-gray-800 dark:text-white mb-3'>How it works:</h3>
                    <ul className='text-sm text-gray-600 dark:text-gray-300 space-y-2'>
                        <li>• 1 credit = 1 text message with AI</li>
                        <li>• Image generation costs 5 credits</li>
                        <li>• Credits never expire</li>
                        <li>• New users get 20 FREE credits on sign up!</li>
                        <li>• Secure payment via Stripe</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Credits;