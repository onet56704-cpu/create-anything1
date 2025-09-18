'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Heart, Users, Target, Globe, ArrowRight, DollarSign, Calendar, MapPin } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import DonationForm from '@/components/DonationForm';
import VolunteerForm from '@/components/VolunteerForm';

export default function HomePage() {
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [showVolunteerForm, setShowVolunteerForm] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Fetch projects
  const { data: projectsData, isLoading: projectsLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const response = await fetch('/api/projects');
      if (!response.ok) throw new Error('Failed to fetch projects');
      return response.json();
    },
  });

  // Fetch impact metrics
  const { data: impactData, isLoading: impactLoading } = useQuery({
    queryKey: ['impact'],
    queryFn: async () => {
      const response = await fetch('/api/impact');
      if (!response.ok) throw new Error('Failed to fetch impact data');
      return response.json();
    },
  });

  const projects = projectsData?.projects || [];
  const metrics = impactData?.realTimeMetrics || {};

  const chartData = projects.map(project => ({
    name: project.title.substring(0, 15) + '...',
    raised: parseFloat(project.raised_amount),
    goal: parseFloat(project.goal_amount),
    progress: (parseFloat(project.raised_amount) / parseFloat(project.goal_amount)) * 100
  }));

  const impactChartData = [
    { name: 'People Helped', value: metrics['People Helped'] || 0, color: '#3B82F6' },
    { name: 'Projects', value: metrics['Projects Completed'] || 0, color: '#10B981' },
    { name: 'Volunteers', value: metrics['Active Volunteers'] || 0, color: '#F59E0B' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 bg-white shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Heart className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">HopeForward</span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a href="#about" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium">About Us</a>
                <a href="#projects" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium">Our Projects</a>
                <a href="#impact" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium">Our Impact</a>
                <a href="#volunteer" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium">Get Involved</a>
                <button 
                  onClick={() => setShowDonationForm(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Donate Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Creating Hope, Changing Lives
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Join us in our mission to provide clean water, education, and emergency relief to communities in need around the world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setShowDonationForm(true)}
                className="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center"
              >
                <Heart className="mr-2 h-5 w-5" />
                Donate Now
              </button>
              <button 
                onClick={() => setShowVolunteerForm(true)}
                className="border-2 border-white text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors flex items-center justify-center"
              >
                <Users className="mr-2 h-5 w-5" />
                Volunteer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Goals */}
      <section id="about" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Purpose</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We believe every person deserves access to basic human needs and opportunities for a better future.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <Target className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
              <p className="text-gray-600">
                To provide sustainable solutions for clean water, education, and emergency relief to underserved communities worldwide.
              </p>
            </div>
            <div className="text-center p-6">
              <Globe className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Our Vision</h3>
              <p className="text-gray-600">
                A world where every person has access to clean water, quality education, and support during times of crisis.
              </p>
            </div>
            <div className="text-center p-6">
              <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Our Values</h3>
              <p className="text-gray-600">
                Transparency, compassion, sustainability, and community empowerment guide everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Projects</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              See how your donations are making a real difference in communities around the world.
            </p>
          </div>
          
          {projectsLoading ? (
            <div className="text-center">Loading projects...</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => {
                const progressPercentage = (parseFloat(project.raised_amount) / parseFloat(project.goal_amount)) * 100;
                return (
                  <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                    <img 
                      src={project.image_url} 
                      alt={project.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                      <p className="text-gray-600 mb-4">{project.summary}</p>
                      
                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>Progress</span>
                          <span>{Math.round(progressPercentage)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div className="flex justify-between text-sm mb-4">
                        <span className="text-gray-600">Raised: ${parseFloat(project.raised_amount).toLocaleString()}</span>
                        <span className="text-gray-600">Goal: ${parseFloat(project.goal_amount).toLocaleString()}</span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-green-600 font-medium">
                          {project.people_helped} people helped
                        </span>
                        <button 
                          onClick={() => {
                            setSelectedProject(project);
                            setShowDonationForm(true);
                          }}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center"
                        >
                          Donate <ArrowRight className="ml-1 h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Impact Metrics */}
      <section id="impact" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Impact</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Transparent metrics showing the real difference your support makes.
            </p>
          </div>

          {impactLoading ? (
            <div className="text-center">Loading impact data...</div>
          ) : (
            <>
              {/* Key Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                <div className="text-center p-6 bg-white rounded-lg shadow">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {(metrics['People Helped'] || 0).toLocaleString()}
                  </div>
                  <div className="text-gray-600">People Helped</div>
                </div>
                <div className="text-center p-6 bg-white rounded-lg shadow">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    ${(metrics['Total Raised'] || 0).toLocaleString()}
                  </div>
                  <div className="text-gray-600">Funds Raised</div>
                </div>
                <div className="text-center p-6 bg-white rounded-lg shadow">
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {(metrics['Projects Completed'] || 0).toLocaleString()}
                  </div>
                  <div className="text-gray-600">Projects</div>
                </div>
                <div className="text-center p-6 bg-white rounded-lg shadow">
                  <div className="text-3xl font-bold text-orange-600 mb-2">
                    {(metrics['Active Volunteers'] || 0).toLocaleString()}
                  </div>
                  <div className="text-gray-600">Volunteers</div>
                </div>
              </div>

              {/* Charts */}
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-xl font-semibold mb-4">Project Funding Progress</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                      <Bar dataKey="raised" fill="#3B82F6" name="Raised" />
                      <Bar dataKey="goal" fill="#E5E7EB" name="Goal" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-xl font-semibold mb-4">Impact Distribution</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={impactChartData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                      >
                        {impactChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Get Involved Section */}
      <section id="volunteer" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Get Involved</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              There are many ways to support our mission and make a difference in the world.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 p-8 rounded-lg">
              <DollarSign className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-semibold mb-4">Make a Donation</h3>
              <p className="text-gray-600 mb-6">
                Your financial support directly funds our projects and helps us reach more communities in need.
              </p>
              <button 
                onClick={() => setShowDonationForm(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Donate Now
              </button>
            </div>
            
            <div className="bg-green-50 p-8 rounded-lg">
              <Users className="h-12 w-12 text-green-600 mb-4" />
              <h3 className="text-2xl font-semibold mb-4">Volunteer With Us</h3>
              <p className="text-gray-600 mb-6">
                Join our team of dedicated volunteers and contribute your skills to help communities worldwide.
              </p>
              <button 
                onClick={() => setShowVolunteerForm(true)}
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Join Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Heart className="h-8 w-8 text-blue-400" />
                <span className="ml-2 text-xl font-bold">HopeForward</span>
              </div>
              <p className="text-gray-400">
                Creating hope and changing lives through sustainable humanitarian projects worldwide.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#about" className="hover:text-white">About Us</a></li>
                <li><a href="#projects" className="hover:text-white">Our Projects</a></li>
                <li><a href="#impact" className="hover:text-white">Our Impact</a></li>
                <li><a href="#volunteer" className="hover:text-white">Get Involved</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>info@hopeforward.org</li>
                <li>+1 (555) 123-4567</li>
                <li>123 Hope Street, City, State 12345</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white">Facebook</a>
                <a href="#" className="text-gray-400 hover:text-white">Twitter</a>
                <a href="#" className="text-gray-400 hover:text-white">Instagram</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 HopeForward. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Donation Modal */}
      {showDonationForm && (
        <DonationForm 
          project={selectedProject}
          onClose={() => {
            setShowDonationForm(false);
            setSelectedProject(null);
          }}
        />
      )}

      {/* Volunteer Modal */}
      {showVolunteerForm && (
        <VolunteerForm 
          onClose={() => setShowVolunteerForm(false)}
        />
      )}
    </div>
  );
}