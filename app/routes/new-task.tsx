import React, { useState } from 'react';
import type { Route } from "./+types/new-task";
import { Sidenav } from '../components/Sidenav/Sidenav';
import $ from 'jquery';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Create New Task" },
    { name: "description", content: "Create a new task with our task wizard" },
  ];
}

interface TaskFormData {
  title: string;
  description: string;
  date: string;
  priority: 'low' | 'medium' | 'high';
  tags: string[];
}

export default function NewTask() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    description: '',
    date: '',
    priority: 'medium',
    tags: []
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [tag, setTag] = useState<string>('');

  // Handle form field changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle adding a tag
  const handleAddTag = () => {
    if (tag.trim() && !formData.tags.includes(tag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tag.trim()]
      }));
      setTag('');
    }
  };

  // Handle removing a tag
  const handleRemoveTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tagToRemove)
    }));
  };

  // Navigate to next step
  const handleNextStep = () => {
    // Use jQuery for a smooth transition
    $('.step-content').fadeOut(200, function() {
      setCurrentStep(prev => prev + 1);
      $('.step-content').fadeIn(200);
    });
  };

  // Navigate to previous step
  const handlePrevStep = () => {
    // Use jQuery for a smooth transition
    $('.step-content').fadeOut(200, function() {
      setCurrentStep(prev => prev - 1);
      $('.step-content').fadeIn(200);
    });
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call with jQuery
    $.ajax({
      url: '#', // Mock URL
      type: 'POST',
      data: JSON.stringify(formData),
      contentType: 'application/json',
      success: function() {
        // Use jQuery for success animation
        $('.form-container').fadeOut(300, function() {
          setIsSuccess(true);
          $('.success-message').fadeIn(300);
        });
      },
      error: function() {
        alert('An error occurred. Please try again.');
        setIsSubmitting(false);
      }
    });
  };

  // Validate current step
  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.title.trim().length > 0;
      case 2:
        return formData.date.trim().length > 0;
      case 3:
        return true; // Description is optional
      default:
        return false;
    }
  };

  // Reset and create another task
  const handleCreateAnother = () => {
    setFormData({
      title: '',
      description: '',
      date: '',
      priority: 'medium',
      tags: []
    });
    setIsSuccess(false);
    setCurrentStep(1);
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidenav />
      
      <div className="flex-1 overflow-auto">
        <div className="container mx-auto py-8 px-4">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">
            Create New Task
          </h1>

          {!isSuccess ? (
            <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between mb-2">
                  {['Basic Info', 'Schedule', 'Details', 'Review'].map((step, index) => (
                    <div 
                      key={index}
                      className={`text-xs font-medium ${
                        currentStep > index + 1 
                          ? 'text-green-500' 
                          : currentStep === index + 1 
                            ? 'text-blue-500' 
                            : 'text-gray-400'
                      }`}
                    >
                      {step}
                    </div>
                  ))}
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(currentStep / 4) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="form-container">
                <form onSubmit={handleSubmit}>
                  {/* Step 1: Basic Info */}
                  {currentStep === 1 && (
                    <div className="step-content space-y-6">
                      <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                        Task Information
                      </h2>
                      
                      <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Task Title *
                        </label>
                        <input
                          type="text"
                          id="title"
                          name="title"
                          value={formData.title}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                          placeholder="Enter task title"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="priority" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Priority
                        </label>
                        <select
                          id="priority"
                          name="priority"
                          value={formData.priority}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Schedule */}
                  {currentStep === 2 && (
                    <div className="step-content space-y-6">
                      <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                        Task Schedule
                      </h2>
                      
                      <div>
                        <label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Due Date *
                        </label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                          required
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 3: Details */}
                  {currentStep === 3 && (
                    <div className="step-content space-y-6">
                      <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                        Task Details
                      </h2>
                      
                      <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Description
                        </label>
                        <textarea
                          id="description"
                          name="description"
                          value={formData.description}
                          onChange={handleChange}
                          rows={4}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                          placeholder="Enter task description"
                        ></textarea>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Tags
                        </label>
                        <div className="flex">
                          <input
                            type="text"
                            value={tag}
                            onChange={(e) => setTag(e.target.value)}
                            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-l-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                            placeholder="Add a tag"
                          />
                          <button
                            type="button"
                            onClick={handleAddTag}
                            className="px-4 py-2 bg-blue-500 text-white rounded-r-md hover:bg-blue-600 focus:outline-none"
                          >
                            Add
                          </button>
                        </div>
                        
                        {formData.tags.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {formData.tags.map((tag, index) => (
                              <span 
                                key={index} 
                                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                              >
                                {tag}
                                <button
                                  type="button"
                                  onClick={() => handleRemoveTag(tag)}
                                  className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full text-blue-400 hover:bg-blue-200 hover:text-blue-600 focus:outline-none"
                                >
                                  &times;
                                </button>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Step 4: Review */}
                  {currentStep === 4 && (
                    <div className="step-content space-y-6">
                      <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                        Review Your Task
                      </h2>
                      
                      <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Title</p>
                            <p className="text-gray-900 dark:text-white">{formData.title}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Priority</p>
                            <p className="capitalize text-gray-900 dark:text-white">{formData.priority}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Due Date</p>
                            <p className="text-gray-900 dark:text-white">{new Date(formData.date).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Tags</p>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {formData.tags.length > 0 ? (
                                formData.tags.map((tag, index) => (
                                  <span 
                                    key={index} 
                                    className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                                  >
                                    {tag}
                                  </span>
                                ))
                              ) : (
                                <span className="text-gray-500 dark:text-gray-400">No tags</span>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        {formData.description && (
                          <div className="mt-4">
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Description</p>
                            <p className="text-gray-900 dark:text-white whitespace-pre-wrap">{formData.description}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="mt-8 flex justify-between">
                    {currentStep > 1 && (
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none"
                      >
                        Back
                      </button>
                    )}
                    
                    <div className="ml-auto">
                      {currentStep < 4 ? (
                        <button
                          type="button"
                          onClick={handleNextStep}
                          disabled={!isStepValid()}
                          className={`px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none ${
                            !isStepValid() ? 'opacity-50 cursor-not-allowed' : ''
                          }`}
                        >
                          Next
                        </button>
                      ) : (
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className={`px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 focus:outline-none ${
                            isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                          }`}
                        >
                          {isSubmitting ? 'Creating...' : 'Create Task'}
                        </button>
                      )}
                    </div>
                  </div>
                </form>
              </div>
            </div>
          ) : (
            <div className="success-message max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow p-8 text-center">
              <div className="mb-6 flex justify-center">
                <div className="rounded-full bg-green-100 p-3">
                  <svg className="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                Task Created Successfully!
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Your task "{formData.title}" has been created and scheduled for {new Date(formData.date).toLocaleDateString()}.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button
                  onClick={handleCreateAnother}
                  className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none"
                >
                  Create Another Task
                </button>
                <button
                  onClick={() => window.location.href = '/'}
                  className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none"
                >
                  Go to Calendar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
