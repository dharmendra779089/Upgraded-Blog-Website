# Import the Flask class to build the web application, and the render_template function to render HTML pages
from flask import Flask, render_template
# Import the requests library to retrieve data from external HTTP services/APIs
import requests

# Send an HTTP GET request to the npoint JSON storage URL and deserialize the response directly into a Python JSON structure (list of posts)
posts = requests.get("https://api.npoint.io/c790b4d5cab58020d391").json()

# Initialize a new Flask application instance using the current module's name as the base directory
app = Flask(__name__)


# Register a route handler for the root URL ('/') of the web server
@app.route('/')
# Define the view function that handles index page requests
def get_all_posts():
    # Render the 'index.html' template page, forwarding the fetched list of posts as a variable named 'all_posts'
    return render_template("index.html", all_posts=posts)


# Register a route handler for the '/about' URL path
@app.route("/about")
# Define the view function that handles about page requests
def about():
    # Render and return the static 'about.html' template content
    return render_template("about.html")


# Register a route handler for the '/contact' URL path
@app.route("/contact")
# Define the view function that handles contact page requests
def contact():
    # Render and return the static 'contact.html' template content
    return render_template("contact.html")


# Register a dynamic route handler for specific posts that parses the post ID in the URL as an integer named 'index'
@app.route("/post/<int:index>")
# Define the view function to retrieve and show a single post based on its dynamic ID parameter
def show_post(index):
    # Initialize a placeholder variable to store the found post, defaulting to None
    requested_post = None
    # Loop through each item in the posts array fetched from the API
    for blog_post in posts:
        # Check if the current post's dictionary 'id' value matches the index requested in the URL
        if blog_post["id"] == index:
            # Assign the matched post to the requested_post placeholder variable
            requested_post = blog_post
    # Render and return the 'post.html' template, passing the resolved post object as a variable named 'post'
    return render_template("post.html", post=requested_post)


# Ensure the Flask web application runs only if this file is executed directly (not imported as a module)
if __name__ == "__main__":
    # Start the Flask web development server with hot-reload debugging enabled on local port 5001
    app.run(debug=True, port=5001)

