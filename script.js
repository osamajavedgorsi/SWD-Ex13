let butt = document.querySelector('.button');

    butt.addEventListener('click',function(){
        let title= prompt("Enter titile of the video", "No title given")
        if(!title) return;

        let cname= prompt("Enter channel name", "unknown")
        if (!cname) return;

        let nviews= prompt("enter the views", "0")
        if (!nviews) return;

        let monthsold= prompt("how many month", "0 months")
        if (!monthsold) return;

        let duration= prompt("Enter duration of the video", "00:00")
        if (!duration) return;

        let imgurl= prompt("Enter url", "not picture")
        if (!imgurl) return;

        createcard(title, cname, nviews, monthsold, duration, imgurl);
        
    })

function createcard(title, cname, nviews, monthsold, duration, picture) {
    // Get the container
    let container = document.querySelector('.container');

    let formattedViews = viewformat(parseInt(nviews));
    // Create card HTML as text
    let cardHTML = `

        <div class="card">
            <div class="image">
                <img src="${picture}"
                    alt="">
                <div class="time">
                    <p>${duration}</p>
                </div>
            </div>
            <div class="text">
                <div class="heading">
                    <h2>${title}</h2>
                </div>
                <div class="otext">
                    <div class="cname">
                        <p>${cname}</p>
                    </div>
                    <div class="noviews">
                        <p>${formattedViews}</p>
                    </div>
                    <div class="monthsold">
                        <p>${monthsold}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add it to the page
    container.innerHTML += cardHTML;
}



function viewformat(views){
    if (views>=1000000){
        return(views/1000000).toFixed(1) + 'M';
    }
    else if(views>=1000){
        return(views/1000).toFixed(1)+'K';
    }
    else{
        return toString();
    }
}

createcard("First video", "codewithus", "100000", "2 months", "10:19", "https://i.ytimg.com/vi/tLBlhp0SA_0/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDQlYRbU-RyYTGCwqXhRBe_VtB9eQ");

createcard("Another video of the course", "codewithus", "12238900", "6 months", "10:19", "https://i.ytimg.com/vi/WYazkpCQNQw/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLAJmOQZzOW7iT6HVevsod6gwwazgQ");

createcard("Introduction to nothing", "code", "1332389", "6 months", "10:19", "https://i.ytimg.com/vi/knVaCNiH-8I/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCc69ItVV86Y_BIPuJ3Q8RL-a0VBg");

createcard("Brainwashed by nothing", "ganjuswags", "238900000", "6 months", "10:19", "https://i.ytimg.com/vi/r-zz3ux_g8A/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAMPHw7zYgGL_NzwztGyGqrs9m5qg");

createcard("Let's keep some code", "codewithus", "12238900", "6 months", "10:19", "https://i.ytimg.com/vi/WYazkpCQNQw/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLAJmOQZzOW7iT6HVevsod6gwwazgQ");