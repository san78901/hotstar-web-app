import { ApiResponse, SearchData, SearchResult } from "../../types";

const searchValue: string | null = localStorage.getItem("searchValue");
const search_value = document.getElementById(
  "search_value"
) as HTMLHeadingElement;
const section_card = document.getElementById("section_cards") as HTMLElement;
const prevBtn = document.getElementById("prev_btn") as HTMLButtonElement;
const nextBtn = document.getElementById("next_btn") as HTMLButtonElement;
const pageNo_ele = document.getElementById("pageNo") as HTMLParagraphElement;

let pageNo = 1;
let total_pages = 0;

const options: ApiResponse = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
  },
};

async function getSearchResult(
  options: ApiResponse,
  searchValue: string,
  pageNo: number
) {
  try {
    const req = await fetch(
      `https://api.themoviedb.org/3/search/multi?query=${searchValue}&include_adult=false&language=en-US&page=${pageNo}`,
      options
    );

    if (!req.ok) {
      throw new Error(`${req.status} ${req.statusText}`);
    }
    search_value.innerText = `search:  ${searchValue}`;
    const res = (await req.json()) as SearchResult;

    total_pages = res.total_pages;

    pageNo_ele.innerText = `Page No: ${res.page} of ${res.total_pages}`;

    const result = res.results as SearchData[];

    result.map((item) => renderSearchResult(item));
  } catch (error) {
    console.log(error);
  }
}

function renderSearchResult({
  id,
  name,
  original_title,
  original_name,
  title,
  backdrop_path,
  poster_path,
  release_date,
  first_air_date,
  media_type,
}: SearchData) {
  const div_card = document.createElement("div") as HTMLDivElement;
  div_card.dataset.id = `${id}`;
  div_card.className = "section_card";

  const picture_ele = document.createElement("picture");

  const source_ele = document.createElement("source");
  source_ele.srcset = `https://image.tmdb.org/t/p/w92${
    poster_path || backdrop_path
  }`;
  source_ele.media = "(180px <= width <= 700px)";
  picture_ele.appendChild(source_ele);

  const source_eledes = document.createElement("source") as HTMLSourceElement;
  source_eledes.srcset = `http://image.tmdb.org/t/p/w154${
    poster_path || backdrop_path
  }`;
  source_eledes.media = "(701px <= width <= 1200px)";
  picture_ele.appendChild(source_eledes);

  const img_ele = document.createElement("img") as HTMLImageElement;
  img_ele.src = `https://image.tmdb.org/t/p/w185${
    poster_path || backdrop_path
  }`;
  img_ele.alt = `${original_title || name || original_name || title}`;
  picture_ele.appendChild(img_ele);

  div_card.appendChild(picture_ele);

  const a_ele = document.createElement("a") as HTMLAnchorElement;
  a_ele.innerText = `${original_title || name || original_name || title}`;
  a_ele.href = "../detail/detail.html";
  a_ele.addEventListener("click", () => {
    localStorage.setItem("dataset_id", `${id}`);
    localStorage.setItem("dataset_mediaType", `${media_type}`);
  });
  div_card.appendChild(a_ele);

  const small_ele = document.createElement("small") as HTMLParagraphElement;
  const date = new Date(`${release_date || first_air_date}`).toDateString();
  small_ele.innerText = date;
  div_card.appendChild(small_ele);

  section_card.appendChild(div_card);
}

if (searchValue) {
  getSearchResult(options, searchValue, pageNo);
}

if (pageNo === 1) {
  prevBtn.style.opacity = "0.2";
}

prevBtn.addEventListener("click", () => {
  if (searchValue && pageNo > 1) {
    pageNo -= 1;
    section_card.innerText = "";
    if (pageNo <= total_pages) {
      nextBtn.style.opacity = "1";
    }
    prevBtn.style.opacity = "1";
    getSearchResult(options, searchValue, pageNo);
  }

  if (pageNo === 1) {
    prevBtn.style.opacity = "0.2";
  }
});

nextBtn.addEventListener("click", () => {
  if (searchValue) {
    pageNo += 1;
    section_card.innerText = "";
    prevBtn.style.opacity = "1";
    if (pageNo === total_pages) {
      nextBtn.style.opacity = "0.2";
    }
    getSearchResult(options, searchValue, pageNo);
  }
});
