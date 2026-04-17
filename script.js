const postForm = document.getElementById('postForm');
const postsList = document.getElementById('postsList');

let savedPosts = JSON.parse(localStorage.getItem('visual_posts')) || [];

function renderPosts() {
    postsList.innerHTML = '';
    
    savedPosts.forEach((post, index) => {
        const div = document.createElement('div');
        div.className = 'post-card shadow';
        
        // Dynamic background image lagane ke liye
        div.style.backgroundImage = `url('${post.bgImage}')`;
        
        div.innerHTML = `
            <div class="delete-btn" onclick="deletePost(${index})">&times;</div>
            <div class="post-content-wrapper">
                <h3>${post.title}</h3>
                <p>${post.content}</p>
                <small style="opacity:0.7">${post.time}</small>
            </div>
        `;
        postsList.appendChild(div);
    });
}

postForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const bgImage = document.getElementById('bgImage').value;
    const content = document.getElementById('content').value;
    const time = new Date().toLocaleString();

    const newPost = { title, bgImage, content, time };
    
    savedPosts.push(newPost);
    localStorage.setItem('visual_posts', JSON.stringify(savedPosts));
    
    postForm.reset();
    renderPosts();
});

function deletePost(index) {
    savedPosts.splice(index, 1);
    localStorage.setItem('visual_posts', JSON.stringify(savedPosts));
    renderPosts();
}

renderPosts();