'use client';

import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { X, Users, Clock, Heart } from 'lucide-react';

export default function VolunteerForm({ onClose }) {
  const queryClient = useQueryClient();
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const volunteerMutation = useMutation({
    mutationFn: async (volunteerData) => {
      const response = await fetch('/api/volunteers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(volunteerData),
      });
      if (!response.ok) {
        throw new Error('Failed to submit volunteer application');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['volunteers'] });
      reset();
      onClose();
      alert('Thank you for your interest in volunteering! We will review your application and get back to you soon.');
    },
    onError: (error) => {
      console.error('Volunteer registration error:', error);
      alert('There was an error submitting your application. Please try again.');
    },
  });

  const onSubmit = (data) => {
    volunteerMutation.mutate(data);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center">
              <Users className="h-6 w-6 text-green-500 mr-2" />
              <h2 className="text-2xl font-bold text-gray-900">Join Our Team</h2>
            </div>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Introduction */}
          <div className="mb-6 p-4 bg-green-50 rounded-lg">
            <div className="flex items-center mb-2">
              <Heart className="h-5 w-5 text-green-600 mr-2" />
              <h3 className="font-semibold text-green-900">Make a Difference</h3>
            </div>
            <p className="text-sm text-green-700">
              Join our community of dedicated volunteers and help us create positive change in communities worldwide.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  {...register('full_name', { required: 'Full name is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Enter your full name"
                />
                {errors.full_name && (
                  <p className="mt-1 text-sm text-red-600">{errors.full_name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /\S+@\S+\.\S+/,
                      message: 'Please enter a valid email address'
                    }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Enter your email address"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  {...register('phone')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Enter your phone number"
                />
              </div>
            </div>

            {/* Skills and Experience */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Skills & Experience</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Skills & Expertise
                </label>
                <textarea
                  {...register('skills')}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Tell us about your skills, experience, or areas of expertise (e.g., teaching, healthcare, construction, fundraising, social media, etc.)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Clock className="inline h-4 w-4 mr-1" />
                  Availability
                </label>
                <textarea
                  {...register('availability')}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="When are you available to volunteer? (e.g., weekends, evenings, specific days, remote work, etc.)"
                />
              </div>
            </div>

            {/* Motivation */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Why do you want to volunteer with us?
              </label>
              <textarea
                {...register('motivation')}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Share what motivates you to volunteer and how you'd like to contribute to our mission..."
              />
            </div>

            {/* Volunteer Opportunities */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Volunteer Opportunities</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
                <div>• Project coordination</div>
                <div>• Fundraising events</div>
                <div>• Social media management</div>
                <div>• Grant writing</div>
                <div>• Field work (travel required)</div>
                <div>• Administrative support</div>
                <div>• Photography/videography</div>
                <div>• Translation services</div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={volunteerMutation.isLoading}
              className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {volunteerMutation.isLoading ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>

          {/* Next Steps */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-2">What happens next?</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                We'll review your application within 3-5 business days
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                You'll receive an email with next steps and orientation details
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                We'll match you with opportunities that fit your skills and availability
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}