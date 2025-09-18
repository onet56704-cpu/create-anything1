"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  Heart,
  Users,
  Target,
  Calendar,
  MapPin,
  DollarSign,
} from "lucide-react";
import DonationForm from "@/components/DonationForm";

export default function ProjectPage({ params }) {
  const [showDonationForm, setShowDonationForm] = useState(false);
  const projectId = params?.id;

  const {
    data: projectData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["project", projectId],
    queryFn: async () => {
      const response = await fetch(`/api/projects/${projectId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch project");
      }
      return response.json();
    },
    enabled: !!projectId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading project details...</p>
        </div>
      </div>
    );
  }

  if (error || !projectData?.project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Project Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            The project you're looking for doesn't exist.
          </p>
          <a
            href="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  const project = projectData.project;
  const progressPercentage =
    (parseFloat(project.raised_amount) / parseFloat(project.goal_amount)) * 100;

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a
              href="/"
              className="flex items-center text-gray-600 hover:text-blue-600"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </a>
            <div className="flex items-center">
              <Heart className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">
                HopeForward
              </span>
            </div>
            <button
              onClick={() => setShowDonationForm(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Donate Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative h-96 bg-gray-900">
        <img
          src={project.image_url}
          alt={project.title}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {project.title}
            </h1>
            <p className="text-xl md:text-2xl">{project.summary}</p>
          </div>
        </div>
      </div>

      {/* Project Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                About This Project
              </h2>
              <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                {project.description ||
                  `${project.title} is making a significant impact in communities that need it most. Through this initiative, we're working to address critical needs and create lasting positive change.

Our approach focuses on sustainable solutions that empower local communities and create long-term benefits. Every donation helps us get closer to our goal and makes a real difference in people's lives.

This project represents our commitment to transparency, effectiveness, and meaningful impact. We work closely with local partners to ensure that resources are used efficiently and that the communities we serve are actively involved in the process.

Join us in this important mission and help us create positive change that will last for generations to come.`}
              </div>
            </div>

            {/* Impact Stories */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Impact Stories
              </h3>
              <div className="bg-blue-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <Users className="h-6 w-6 text-blue-600 mr-2" />
                  <span className="font-semibold text-blue-900">
                    Community Impact
                  </span>
                </div>
                <p className="text-blue-800">
                  This project has already helped{" "}
                  <strong>{project.people_helped} people</strong> in communities
                  around the world. Each contribution brings us closer to our
                  goal and creates meaningful change in people's lives.
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-6">
              {/* Progress */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    Progress
                  </span>
                  <span className="text-sm font-medium text-gray-700">
                    {Math.round(progressPercentage)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Funding Stats */}
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Raised</span>
                  <span className="font-semibold text-green-600">
                    ${parseFloat(project.raised_amount).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Goal</span>
                  <span className="font-semibold">
                    ${parseFloat(project.goal_amount).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Remaining</span>
                  <span className="font-semibold text-blue-600">
                    $
                    {(
                      parseFloat(project.goal_amount) -
                      parseFloat(project.raised_amount)
                    ).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* People Helped */}
              <div className="bg-green-50 p-4 rounded-lg mb-6">
                <div className="flex items-center justify-center">
                  <Users className="h-8 w-8 text-green-600 mr-3" />
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-800">
                      {project.people_helped}
                    </div>
                    <div className="text-sm text-green-600">People Helped</div>
                  </div>
                </div>
              </div>

              {/* Donation Button */}
              <button
                onClick={() => setShowDonationForm(true)}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center mb-4"
              >
                <Heart className="h-5 w-5 mr-2" />
                Support This Project
              </button>

              {/* Project Info */}
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  Started {new Date(project.created_at).toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <Target className="h-4 w-4 mr-2" />
                  Status:{" "}
                  {project.status === "active" ? "Active" : project.status}
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-2">
                    Your donation is secure and tax-deductible
                  </p>
                  <div className="flex justify-center space-x-3 text-xs text-gray-400">
                    <span>🔒 Secure</span>
                    <span>📧 Receipt</span>
                    <span>💳 Safe</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Projects */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Other Projects
            </h2>
            <p className="text-lg text-gray-600">
              Explore more ways to make a difference
            </p>
          </div>
          <div className="text-center">
            <a
              href="/"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              View All Projects
            </a>
          </div>
        </div>
      </div>

      {/* Donation Modal */}
      {showDonationForm && (
        <DonationForm
          project={project}
          onClose={() => setShowDonationForm(false)}
        />
      )}
    </div>
  );
}
