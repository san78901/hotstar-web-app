import {
  ApiResponse,
  MovieDetailResponse,
  RenderContentResponse,
  TvShowDetailResponse,
} from "../../types";

const detail_section = document.getElementById("detail_section");

const get_datasetId = localStorage.getItem("dataset_id");
const get_datasetMediaType = localStorage.getItem("dataset_mediaType");

const options: ApiResponse = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
  },
};

async function fetchDetailData(
  get_datasetId: string,
  get_datasetMediaType: string,
  options: ApiResponse
) {
  try {
    const req = await fetch(
      `https://api.themoviedb.org/3/${get_datasetMediaType}/${get_datasetId}?append_to_response=videos%2C%20images&language=en-US`,
      options
    );

    if (!req.ok) {
      throw new Error(`${req.status} ${req.statusText}`);
    }

    if (get_datasetMediaType === "tv") {
      const res = (await req.json()) as TvShowDetailResponse;
      renderContent({ ...res });
    } else {
      const res = (await req.json()) as MovieDetailResponse;
      renderContent({ ...res });
    }
  } catch (error) {
    console.log(error);
  }
}

if (get_datasetId && get_datasetMediaType) {
  fetchDetailData(get_datasetId, get_datasetMediaType, options);
}

function renderContent({
  name,
  genres,
  backdrop_path,
  overview,
  original_title,
}: RenderContentResponse) {
  const img_ele = document.createElement("img") as HTMLImageElement;
  img_ele.className = "detail_section-bg";
  img_ele.src = `https://image.tmdb.org/t/p/w780${backdrop_path}`;
  const text = name || original_title;
  if (text) {
    img_ele.alt = text;
  }
  detail_section?.appendChild(img_ele);

  genres.map((item) => {
    const genres_btn = document.createElement("button") as HTMLButtonElement;
    genres_btn.innerText = item.name;
    genres_btn.dataset.id = `${item.id}`;
    genres_btn.className = "detail_section-btn";
    detail_section?.appendChild(genres_btn);
  });

  const h3_ele = document.createElement("h3") as HTMLHeadingElement;

  if (text) {
    h3_ele.innerText = text;
  }
  detail_section?.appendChild(h3_ele);

  const p_ele = document.createElement("p") as HTMLParagraphElement;
  p_ele.innerText = overview;
  detail_section?.appendChild(p_ele);
}
