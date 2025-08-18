<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Chatbot Assessment - Nithin Peddapelly</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body {
            font-family: 'Inter', sans-serif;
        }
        .section-title {
            border-bottom: 2px solid #3b82f6;
            padding-bottom: 8px;
            margin-bottom: 16px;
            font-size: 1.5rem;
            font-weight: 600;
            color: #1e40af;
        }
        .card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        }
    </style>
</head>
<body class="bg-gray-50 text-gray-800">

    <!-- Header -->
    <header class="bg-white shadow-md sticky top-0 z-50">
        <nav class="container mx-auto px-6 py-4 flex justify-between items-center">
            <div class="text-2xl font-bold text-blue-800">
                <i class="fas fa-cogs mr-2"></i>Chatbot Assessment
            </div>
            <div class="hidden md:flex space-x-6">
                <a href="#about" class="text-gray-600 hover:text-blue-600 transition">About</a>
                <a href="#approach" class="text-gray-600 hover:text-blue-600 transition">My Approach</a>
                <a href="#tech-stack" class="text-gray-600 hover:text-blue-600 transition">Tech Stack</a>
                <a href="#contact" class="text-gray-600 hover:text-blue-600 transition">Contact</a>
            </div>
            <div class="md:hidden">
                <button id="menu-btn" class="text-gray-600 hover:text-blue-600 focus:outline-none">
                    <i class="fas fa-bars text-2xl"></i>
                </button>
            </div>
        </nav>
        <div id="mobile-menu" class="hidden md:hidden px-6 pb-4">
            <a href="#about" class="block py-2 text-gray-600 hover:text-blue-600 transition">About</a>
            <a href="#approach" class="block py-2 text-gray-600 hover:text-blue-600 transition">My Approach</a>
            <a href="#tech-stack" class="block py-2 text-gray-600 hover:text-blue-600 transition">Tech Stack</a>
            <a href="#contact" class="block py-2 text-gray-600 hover:text-blue-600 transition">Contact</a>
        </div>
    </header>

    <main class="container mx-auto px-6 py-12">

        <!-- Hero Section -->
        <section class="text-center mb-20">
            <h1 class="text-5xl font-bold text-blue-900 mb-4">No-Code Chatbot Application</h1>
            <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">This project is a chatbot I built as part of an assessment to demonstrate my ability to quickly adapt to new, no-code/low-code technologies.</p>
            <div class="flex justify-center space-x-4">
                <a href="https://chatbot19n.netlify.app/" target="_blank" class="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-blue-700 transition">Live Demo</a>
            </div>
        </section>

        <!-- About The Project -->
        <section id="about" class="mb-16">
            <h2 class="section-title">About The Project</h2>
            <p class="text-lg leading-relaxed">
                I was given this assessment with a tech stack that was new to me. The goal wasn't to test my existing knowledge, but rather to see how quickly I could learn and adapt to different tools. It was a completely no-code task, which challenged me to think about problem-solving in a new way, focusing on workflow automation and integration rather than traditional coding. This project showcases my adaptability and my approach to figuring things out independently.
            </p>
        </section>

        <!-- Assessment Requirements & My Approach -->
        <section id="approach" class="mb-16">
            <h2 class="section-title">Assessment Requirements & My Approach</h2>
            <div class="space-y-8">
                <div class="bg-white p-6 rounded-lg shadow-md card">
                    <h3 class="text-2xl font-semibold mb-3 text-blue-800">Authentication with Nhost</h3>
                    <p class="text-lg"><strong>The Goal:</strong> Implement a secure email-based sign-up and sign-in system, ensuring only authenticated users could access the chat features.</p>
                    <p class="text-lg mt-2"><strong>My Solution:</strong> I used <strong>Nhost Auth</strong> to handle the entire user authentication flow. It provided a ready-to-use solution for managing users, which I integrated into the application. I then configured the access rules in the backend to lock down the chat functionality, making it accessible only after a user successfully logged in.</p>
                </div>
                <div class="bg-white p-6 rounded-lg shadow-md card">
                    <h3 class="text-2xl font-semibold mb-3 text-blue-800">Database & API with Hasura (GraphQL)</h3>
                    <p class="text-lg"><strong>The Goal:</strong> Set up the database and ensure all communication from the frontend was done exclusively through GraphQL, with strict user-based data permissions.</p>
                    <p class="text-lg mt-2"><strong>My Solution:</strong> I used <strong>Hasura</strong> to create the `chats` and `messages` tables. The most critical part was implementing Row-Level Security (RLS). I configured permissions so that a user could only read or write to their own chat data, guaranteeing privacy. I strictly followed the GraphQL-only requirement; the entire frontend relies on GraphQL queries, mutations, and subscriptions for all data interactions, with zero REST API calls.</p>
                </div>
                <div class="bg-white p-6 rounded-lg shadow-md card">
                    <h3 class="text-2xl font-semibold mb-3 text-blue-800">Automation with n8n & OpenRouter</h3>
                    <p class="text-lg"><strong>The Goal:</strong> Create a chatbot powered by an external AI model, triggered by a user sending a message, without any API calls from the frontend.</p>
                    <p class="text-lg mt-2"><strong>My Solution:</strong> This is where the no-code automation came into play. I created a <strong>Hasura Action</strong> that triggers a webhook in my <strong>n8n</strong> workflow whenever a user sends a message. The n8n workflow then securely calls the <strong>OpenRouter API</strong> to get an AI-generated response. Finally, the workflow writes that response back into the Hasura database via a GraphQL mutation. This architecture cleanly separates the AI logic from the frontend and keeps API keys secure.</p>
                </div>
            </div>
        </section>

        <!-- Built With -->
        <section id="tech-stack" class="mb-16">
            <h2 class="section-title">Tech Stack (No-Code / Low-Code)</h2>
            <div class="flex flex-wrap gap-4">
                <span class="bg-orange-100 text-orange-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded-full">n8n (Workflow Automation)</span>
                <span class="bg-indigo-100 text-indigo-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded-full">Hasura (GraphQL & Database)</span>
                <span class="bg-teal-100 text-teal-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded-full">Nhost (Authentication)</span>
                <span class="bg-gray-100 text-gray-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded-full">OpenRouter (AI Model API)</span>
            </div>
        </section>

        <!-- Important Notice -->
        <section id="notice" class="mb-16 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
            <h2 class="font-bold text-xl mb-2"><i class="fas fa-exclamation-triangle mr-2"></i>Important Notice</h2>
            <p class="text-lg">Please be aware that the live demo for this project is temporary and will expire on <strong>August 29, 2025</strong> (14 days from August 15, 2025).</p>
        </section>
        
        <!-- Contact -->
        <section id="contact" class="text-center bg-white p-12 rounded-lg shadow-lg">
            <h2 class="section-title inline-block">Contact</h2>
            <p class="text-lg my-4">Nithin Peddapelly - <a href="mailto:nithinpeddapelly@gmail.com" class="text-blue-600 hover:underline">nithinpeddapelly@gmail.com</a></p>
            <p class="text-lg">Project Link: <a href="https://chatbot19n.netlify.app/" target="_blank" class="text-blue-600 hover:underline">https://chatbot19n.netlify.app/</a></p>
        </section>

    </main>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white py-6">
        <div class="container mx-auto text-center">
            <p>&copy; 2025 Nithin Peddapelly. All Rights Reserved.</p>
        </div>
    </footer>

    <script>
        // Simple script for mobile menu toggle
        const menuBtn = document.getElementById('menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    </script>

</body>
</html>
