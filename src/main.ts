import {
  DataResponse,
  ApiResponse,
  MovieSection,
  MovieDataResponse,
  TvShowDataResponse,
  TvShowSection,
} from "./types";

const showcase_section = document.getElementById(
  "showcase_section"
) as HTMLDivElement;
const prev_btn = document.getElementById("prev_btn") as HTMLButtonElement;
const next_btn = document.getElementById("next_btn") as HTMLButtonElement;

const section_movies = document.getElementById(
  "section_movies"
) as HTMLDivElement;
const pre_movieBtn = document.getElementById(
  "prevMoviesBtn"
) as HTMLButtonElement;
const next_movieBtn = document.getElementById(
  "nextMoviesBtn"
) as HTMLButtonElement;

const section_tvshows = document.getElementById(
  "section_tvShows"
) as HTMLDivElement;
const tvshows_prevBtn = document.getElementById(
  "prevTvshowsBtn"
) as HTMLButtonElement;
const tvshows_nextBtn = document.getElementById(
  "nextTvshowsBtn"
) as HTMLButtonElement;
const search_btn = document.getElementById("search_btn") as HTMLButtonElement;
const search_input = document.getElementById(
  "search_input"
) as HTMLInputElement;

const options: ApiResponse = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
  },
};

async function getTrading(url: string, options: ApiResponse) {
  try {
    const req = await fetch(url, options);
    if (!req.ok) {
      throw new Error(`response was not ok , ${req.statusText}`);
    }
    const res: DataResponse = await req.json();

    res.results.map((item) => {
      if (
        (item.id && item.original_title) ||
        item.title ||
        item.name ||
        (item.original_name &&
          item.overview &&
          item.backdrop_path &&
          item.release_date) ||
        item.first_air_date
      ) {
        const showcase_card = document.createElement("div") as HTMLDivElement;
        showcase_card.className = "showcase_card";
        showcase_section.appendChild(showcase_card);

        const picture_ele = document.createElement(
          "picture"
        ) as HTMLPictureElement;

        const source_eleTabSizeExtraTwo = document.createElement(
          "source"
        ) as HTMLSourceElement;
        source_eleTabSizeExtraTwo.setAttribute("media", "(min-width: 800px)");
        source_eleTabSizeExtraTwo.setAttribute(
          "srcset",
          `https://image.tmdb.org/t/p/w780${item.backdrop_path}`
        );
        picture_ele.appendChild(source_eleTabSizeExtraTwo);

        const source_eleExtraTabSize = document.createElement(
          "source"
        ) as HTMLSourceElement;
        source_eleExtraTabSize.setAttribute("media", "(min-width: 510px )");
        source_eleExtraTabSize.setAttribute(
          "srcset",
          `https://image.tmdb.org/t/p/w500${item.backdrop_path}`
        );
        picture_ele.appendChild(source_eleExtraTabSize);

        const source_eleTabSize = document.createElement(
          "source"
        ) as HTMLSourceElement;
        source_eleTabSize.setAttribute("media", "(min-width: 350px)");
        source_eleTabSize.setAttribute(
          "srcset",
          `https://image.tmdb.org/t/p/w342${item.backdrop_path}`
        );
        picture_ele.appendChild(source_eleTabSize);

        const source_eleMobile = document.createElement(
          "source"
        ) as HTMLSourceElement;
        source_eleMobile.srcset = `https://image.tmdb.org/t/p/w185${item.backdrop_path}`;
        source_eleMobile.media = "(min-width: 230px)";
        picture_ele.appendChild(source_eleMobile);

        const source_ele = document.createElement(
          "source"
        ) as HTMLSourceElement;
        source_ele.setAttribute("media", "(min-width: 140px)");
        source_ele.setAttribute(
          "srcset",
          `https://image.tmdb.org/t/p/w154${item.backdrop_path}`
        );
        picture_ele.appendChild(source_ele);

        const showcase_img = document.createElement("img") as HTMLImageElement;
        showcase_img.setAttribute("fetchpriority", "low");
        showcase_img.setAttribute(
          "src",
          `https://image.tmdb.org/t/p/original${item.backdrop_path}`
        );
        showcase_img.setAttribute(
          "alt",
          `${
            item.original_title || item.title || item.name || item.original_name
          }`
        );

        picture_ele.appendChild(showcase_img);
        showcase_card.appendChild(picture_ele);

        const showcase_content = document.createElement(
          "div"
        ) as HTMLDivElement;
        showcase_content.className = "showcase_card-content";
        showcase_card.appendChild(showcase_content);

        const showcase_title = document.createElement("a") as HTMLAnchorElement;
        showcase_title.addEventListener("click", () => {
          localStorage.setItem("dataset_id", `${item.id}`);
          localStorage.setItem("dataset_mediaType", `${item.media_type}`);
          showcase_title.href = "./routes/detail/detail.html";
        });
        showcase_title.innerHTML = `${
          item.original_title || item.title || item.name || item.original_name
        }`;
        showcase_content.appendChild(showcase_title);

        const dateFormat = item.release_date
          ? `${item.release_date}`
          : `${item.first_air_date}`;

        const movieDate = new Date(dateFormat).toDateString();

        const showcase_small = document.createElement("small");
        showcase_small.innerHTML = `${movieDate}`;
        showcase_content.appendChild(showcase_small);

        const showcase_p = document.createElement("p") as HTMLParagraphElement;
        const text_length = item.overview.length;

        if (text_length > 200) {
          const truncate_text = item.overview.replace(
            item.overview.substring(200),
            "..."
          );
          showcase_p.innerHTML = `${truncate_text}`;
          showcase_content.appendChild(showcase_p);
        } else {
          showcase_p.innerHTML = `${item.overview}`;
          showcase_content.appendChild(showcase_p);
        }
      }
    });
  } catch (error) {
    console.log(error);
  }
}

getTrading(
  "https://api.themoviedb.org/3/trending/all/day?language=en-US",
  options
);

next_btn.addEventListener("click", (e: Event) => {
  const widthOfSlide = (e.target as HTMLButtonElement).parentElement
    ?.previousElementSibling?.children[0]?.clientWidth;

  if (widthOfSlide) {
    showcase_section.scrollLeft += widthOfSlide;
  }
});

prev_btn.addEventListener("click", (e) => {
  const widthOfSlide = (e.target as HTMLButtonElement).parentElement
    ?.previousElementSibling?.children[0]?.clientWidth;

  if (widthOfSlide) {
    showcase_section.scrollLeft -= widthOfSlide;
  }
});

async function getMovies(url: string, options: ApiResponse) {
  try {
    const req = await fetch(url, options);

    if (!req.ok) {
      throw new Error(`${req.status} ${req.statusText}`);
    }
    const res: MovieDataResponse = await req.json();
    const movieResults: MovieSection[] = res.results;

    movieResults.map((item) => {
      if (item.id && item.poster_path && (item.original_title || item.title)) {
        const movies_card = document.createElement("div") as HTMLDivElement;
        movies_card.dataset.id = `${item.id}`;
        movies_card.className = "movies_card";
        section_movies.appendChild(movies_card);

        const picture_ele = document.createElement(
          "picture"
        ) as HTMLPictureElement;

        const source_eleMobile1 = document.createElement(
          "source"
        ) as HTMLSourceElement;
        source_eleMobile1.media = "(150px <= width <= 968px)";
        source_eleMobile1.srcset = `http://image.tmdb.org/t/p/w92${item.poster_path}`;
        picture_ele.appendChild(source_eleMobile1);

        const source_eleMobile2 = document.createElement(
          "source"
        ) as HTMLSourceElement;
        source_eleMobile2.media = "(968px <= width <= 1200px)";
        source_eleMobile2.srcset = `http://image.tmdb.org/t/p/w185${item.poster_path}`;
        picture_ele.appendChild(source_eleMobile2);

        const img_ele = document.createElement("img") as HTMLImageElement;
        img_ele.src = `http://image.tmdb.org/t/p/w154${item.poster_path}`;
        img_ele.alt = `${item.original_title || item.title}`;
        img_ele.decoding = "async";
        img_ele.setAttribute("fetchpriority", "low");
        img_ele.loading = "lazy";
        picture_ele.appendChild(img_ele);

        movies_card.appendChild(picture_ele);

        const link_title = document.createElement("a") as HTMLAnchorElement;
        link_title.innerText = `${item.original_title || item.title}`;
        link_title.href = "./routes/detail/detail.html";

        link_title.addEventListener("click", () => {
          localStorage.setItem("dataset_id", `${item.id}`);
          localStorage.setItem("dataset_mediaType", "movie");
        });

        movies_card.appendChild(link_title);
      }
    });
  } catch (err) {
    console.log(err);
  }
}

getMovies(
  `https://api.themoviedb.org/3/movie/popular?language=en-US&page=1`,
  options
);

pre_movieBtn.addEventListener("click", (e: Event) => {
  const movieBtn = (e.target as HTMLButtonElement).parentElement
    ?.previousElementSibling?.children[0]?.clientWidth;

  if (movieBtn) {
    section_movies.style.scrollBehavior = "smooth";
    section_movies.scrollLeft -= movieBtn * 2;
  }
});

next_movieBtn.addEventListener("click", (e) => {
  const movieBtn = (e.target as HTMLButtonElement).parentElement
    ?.previousElementSibling?.children[0]?.clientWidth;

  if (movieBtn) {
    section_movies.style.scrollBehavior = "smooth";
    section_movies.scrollLeft += movieBtn * 2;
  }
});

async function getTvShows(url: string, options: ApiResponse) {
  try {
    const req = await fetch(url, options);

    if (!req.ok) {
      throw new Error(`${req.status} ${req.statusText}`);
    }
    const res: TvShowDataResponse = await req.json();
    const resTvShow: TvShowSection[] = res.results;
    resTvShow.map((item) => {
      if (item.id && (item.name || item.original_name) && item.poster_path) {
        const tvshows_card = document.createElement("div");
        tvshows_card.dataset.id = String(`${item.id}`);
        tvshows_card.className = "tvshows_card";
        section_tvshows.appendChild(tvshows_card);

        const picture_ele = document.createElement(
          "picture"
        ) as HTMLPictureElement;

        const source_ele = document.createElement(
          "source"
        ) as HTMLSourceElement;
        source_ele.media = "(160px <=width <= 900px)";
        source_ele.srcset = `http://image.tmdb.org/t/p/w92${item.poster_path}`;
        picture_ele.appendChild(source_ele);

        const img_ele = document.createElement("img") as HTMLImageElement;
        img_ele.src = `http://image.tmdb.org/t/p/w154${item.poster_path}`;
        img_ele.alt = `${item.name || item.original_name}`;
        img_ele.loading = "lazy";
        img_ele.decoding = "async";
        img_ele.setAttribute("fetchpriority", "low");
        picture_ele.appendChild(img_ele);

        tvshows_card.appendChild(picture_ele);

        const link_title = document.createElement("a") as HTMLAnchorElement;
        link_title.href = "./routes/detail/detail.html";
        link_title.innerText = `${item.name || item.original_name}`;

        link_title.addEventListener("click", () => {
          localStorage.setItem("dataset_id", `${item.id}`);
          localStorage.setItem("dataset_mediaType", "tv");
        });

        tvshows_card.appendChild(link_title);
      }
    });
  } catch (err) {
    console.log(err);
  }
}

getTvShows(
  `https://api.themoviedb.org/3/discover/tv?language=en-US&page=1`,
  options
);

tvshows_nextBtn.addEventListener("click", (e: Event) => {
  const tvShowBtn = (e.target as HTMLButtonElement).parentElement
    ?.previousElementSibling?.children[0].clientWidth;

  if (tvShowBtn) {
    section_tvshows.style.scrollBehavior = "smooth";
    section_tvshows.scrollLeft += tvShowBtn * 2;
  }
});

tvshows_prevBtn.addEventListener("click", (e) => {
  const tvShowBtn = (e.target as HTMLButtonElement).parentElement
    ?.previousElementSibling?.children[0].clientWidth;

  if (tvShowBtn) {
    section_tvshows.style.scrollBehavior = "smooth";
    section_tvshows.scrollLeft -= tvShowBtn * 2;
  }
});

search_btn.addEventListener("click", () => {
  localStorage.setItem("searchValue", `${search_input.value}`);
  location.href = "./routes/search/search.html";
  search_input.value = "";
});
