import blogPostsData from '../../render/index_lookup.json' with {type: 'json'}


function getQueryTag() {

	const urlParams = new URLSearchParams(window.location.search);
	
	let queryValue = urlParams.get('query'); // Captures "#reel" or "reel"

	if (!queryValue) return "all";

	return queryValue
}

function getActiveTagButtons(){

	// const urlParams = new URLSearchParams(window.location.search);

	let currentQuery = getQueryTag()

	if (currentQuery){

		const buttons = document.querySelectorAll('.chip-label')

		// console.log('URL Query:', currentQuery, '| Buttons found:', buttons.length);

		buttons.forEach(button => {

			const buttonCategory = button.getAttribute('data-category');

			// console.log('Button data-category:', buttonCategory);

			const cleanCategory = buttonCategory.replace(/\s+/g, ' ').trim().toLowerCase();
			const cleanQuery = currentQuery.replace(/\s+/g, ' ').trim().toLowerCase();

			if (buttonCategory && cleanCategory === cleanQuery){

				button.classList.add('active');
			}
		});
	}
};


function goToSearch(category) {

    const { hostname, pathname, origin } = window.location;
    // Detect '/repo-name' on github.io project sites; 
    // empty on localhost/custom domains
    const base = hostname.endsWith("github.io")
      ? "/" + pathname.split("/").filter(Boolean)[0]
      : "";

    window.location.href = `${origin}${base}/render/search.html?query=${encodeURIComponent(category)}`;

  }

window.goToSearch = goToSearch;

async function readBlogpostTags(){

	// concise: extend to ul under concrete div: <div class="blogpost_container"> 
	// const links = document.querySelectorAll('ul a');
	// why wanted to do this generic¿?;
	// setup the blogPostsData as lookUP ¿? ;
	// the query by tags is missing then; if not used this part;
	// check if there is in the correct page to apply this rendering by tag and search alike; 
	// query likes this application to the proyect; 

	const links = document.querySelectorAll('.filter_container ul a');
	const container = document.querySelector('.filter_container')

	function queryRenderPosts(selectedTag){

		const filteredPosts = selectedTag === "all"
			? blogPostsData 
			: blogPostsData.filter(post => post.tags.map(t => t.toLowerCase()).includes(selectedTag.toLowerCase()))


		if (filteredPosts.length === 0){
			container.innerHTML = "<p> No posts found matching this tag.</p>"
			return;
		}

		// THEN GENERATE: 

		const listItemsHTML = filteredPosts.map(post => `
			<li>
				<a href= "${post.url}">${post.title}</a>
				<time datetime="${post.date}" class="date">${post.date}</time>
			</li>
		`).join("")

		container.innerHTML = `<ul>${listItemsHTML}</ul>`;
	}

	const query = getQueryTag();

    queryRenderPosts(query);
};

readBlogpostTags();

getActiveTagButtons();
