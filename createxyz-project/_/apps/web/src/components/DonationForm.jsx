'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { X, Heart, CreditCard } from 'lucide-react';

export default function DonationForm({ project, onClose }) {
  const [isRecurring, setIsRecurring] = useState(false);
  const [customAmount, setCustomAmount] = useState('');
  const [selectedAmount, setSelectedAmount] = useState(50);
  const queryClient = useQueryClient();

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const donationMutation = useMutation({
    mutationFn: async (donationData) => {
      const response = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(donationData),
      });
      if (!response.ok) {
        throw new Error('Failed to process donation');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      queryClient.invalidateQueries({ queryKey: ['impact'] });
      reset();
      onClose();
      alert('Thank you for your donation! Your support makes a real difference.');
    },
    onError: (error) => {
      console.error('Donation error:', error);
      alert('There was an error processing your donation. Please try again.');
    },
  });

  const onSubmit = (data) => {
    const amount = customAmount ? parseFloat(customAmount) : selectedAmount;
    
    if (!amount || amount <= 0) {
      alert('Please enter a valid donation amount');
      return;
    }

    donationMutation.mutate({
      donor_name: data.donor_name,
      donor_email: data.donor_email,
      amount: amount,
      project_id: project?.id || null,
      is_recurring: isRecurring,
    });
  };

  const predefinedAmounts = [25, 50, 100, 250, 500];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center">
              <Heart className="h-6 w-6 text-red-500 mr-2" />
              <h2 className="text-2xl font-bold text-gray-900">Make a Donation</h2>
            </div>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Project Info */}
          {project && (
            <div className="mb-6 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Supporting: {project.title}</h3>
              <p className="text-sm text-blue-700">{project.summary}</p>
              <div className="mt-2 text-sm text-blue-600">
                Goal: ${parseFloat(project.goal_amount).toLocaleString()} | 
                Raised: ${parseFloat(project.raised_amount).toLocaleString()}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Amount Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Donation Amount
              </label>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {predefinedAmounts.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => {
                      setSelectedAmount(amount);
                      setCustomAmount('');
                    }}
                    className={`p-3 text-center rounded-lg border-2 transition-colors ${
                      selectedAmount === amount && !customAmount
                        ? 'border-blue-600 bg-blue-50 text-blue-600'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                <input
                  type="number"
                  placeholder="Custom amount"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(0);
                  }}
                  className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="1"
                  step="0.01"
                />
              </div>
            </div>

            {/* Recurring Donation */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="recurring"
                checked={isRecurring}
                onChange={(e) => setIsRecurring(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="recurring" className="ml-2 text-sm text-gray-700">
                Make this a monthly recurring donation
              </label>
            </div>

            {/* Donor Information */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  {...register('donor_name', { required: 'Name is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your full name"
                />
                {errors.donor_name && (
                  <p className="mt-1 text-sm text-red-600">{errors.donor_name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  {...register('donor_email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /\S+@\S+\.\S+/,
                      message: 'Please enter a valid email address'
                    }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your email address"
                />
                {errors.donor_email && (
                  <p className="mt-1 text-sm text-red-600">{errors.donor_email.message}</p>
                )}
              </div>
            </div>

            {/* Payment Info Note */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <CreditCard className="h-5 w-5 text-gray-600 mr-2" />
                <span className="text-sm font-medium text-gray-700">Secure Payment</span>
              </div>
              <p className="text-xs text-gray-600">
                This is a demo form. In a real implementation, this would integrate with Stripe or PayPal for secure payment processing.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={donationMutation.isLoading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {donationMutation.isLoading ? 'Processing...' : 
                `Donate $${customAmount || selectedAmount || 0}`
              }
            </button>
          </form>

          {/* Trust Indicators */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="text-center">
              <p className="text-xs text-gray-500 mb-2">Your donation is secure and tax-deductible</p>
              <div className="flex justify-center space-x-4 text-xs text-gray-400">
                <span>🔒 SSL Encrypted</span>
                <span>💳 Secure Payment</span>
                <span>📧 Receipt Sent</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}