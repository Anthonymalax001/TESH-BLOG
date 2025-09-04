<script>
        // Initialize AOS animations
        AOS.init();
        
        // Initialize feather icons
        feather.replace();
        
        // Mobile menu toggle
        document.getElementById('mobile-menu-button').addEventListener('click', function() {
            const menu = document.getElementById('mobile-menu');
            menu.classList.toggle('hidden');
        });
        
        // User dropdown toggle
        const userButton = document.getElementById('user-button');
        if (userButton) {
            userButton.addEventListener('click', function() {
                const dropdown = document.getElementById('dropdown-menu');
                dropdown.classList.toggle('hidden');
            });
        }
        
        // Navigation function
        function navigateTo(page, id = null) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(el => {
                el.classList.add('hidden');
            });
            
            // Show the requested page
            document.getElementById(`${page}-page`).classList.remove('hidden');
            
            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(el => {
                el.classList.remove('active-nav');
            });
            
            if (page === 'blog' || page === 'edit') {
                document.getElementById('blogs-link').classList.add('active-nav');
            } else if (page !== 'login' && page !== 'register') {
                document.getElementById(`${page}-link`).classList.add('active-nav');
            }
            
            // Close mobile menu if open
            document.getElementById('mobile-menu').classList.add('hidden');
            
            // Scroll to top
            window.scrollTo(0, 0);
            
            // Load specific content if needed (like a specific blog post)
            if (page === 'blog' && id) {
                // Here you would fetch the blog post from the backend
                console.log(`Loading blog post with id: ${id}`);
            } else if (page === 'edit' && id) {
                // Here you would fetch the blog post to edit from the backend
                console.log(`Editing blog post with id: ${id}`);
            }
        }
        
        // Form submissions
        document.getElementById('login-form')?.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would handle login with the backend
            console.log('Login form submitted');
            
            // Simulate successful login
            simulateLogin('john.doe@example.com');
        });
        
        document.getElementById('register-form')?.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would handle registration with the backend
            console.log('Register form submitted');
            
            // Simulate successful registration and login
            simulateLogin(document.getElementById('email').value);
        });
        
        document.getElementById('blog-form')?.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would handle blog creation with the backend
            console.log('Blog form submitted');
            alert('Blog post created successfully!');
            navigateTo('blogs');
        });
        
        document.getElementById('edit-blog-form')?.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would handle blog update with the backend
            console.log('Edit blog form submitted');
            alert('Blog post updated successfully!');
            navigateTo('blog', '1');
        });
        
        document.getElementById('profile-form')?.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would handle profile update with the backend
            console.log('Profile form submitted');
            alert('Profile updated successfully!');
        });
        
        // Simulate login function
        function simulateLogin(email) {
            // Show user menu and hide auth buttons
            document.getElementById('auth-buttons').classList.add('hidden');
            document.getElementById('user-menu').classList.remove('hidden');
            document.getElementById('username-display').textContent = email.split('@')[0];
            
            // Navigate to home page
            navigateTo('home');
            
            // Show edit/delete buttons on blog pages
            document.getElementById('blog-actions').classList.remove('hidden');
        }
        
        // Logout function
        function logout() {
            // Hide user menu and show auth buttons
            document.getElementById('auth-buttons').classList.remove('hidden');
            document.getElementById('user-menu').classList.add('hidden');
            
            // Navigate to home page
            navigateTo('home');
            
            // Hide edit/delete buttons on blog pages
            document.getElementById('blog-actions').classList.add('hidden');
        }
        
        // Edit blog function
        function editBlog() {
            navigateTo('edit', '1');
        }
        
        // Delete blog function
        function deleteBlog(id = '1') {
            if (confirm('Are you sure you want to delete this blog post?')) {
                // Here you would handle blog deletion with the backend
                console.log(`Deleting blog post with id: ${id}`);
                alert('Blog post deleted successfully!');
                navigateTo('blogs');
            }
        }
        
        // Initialize with home page
        navigateTo('home');
    </script>

