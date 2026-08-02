import axios from "axios";

const API = "56848306-65d97f1df0ff327414a7d8037"

let page = 1;

async function getImagesByQuery(query, page = 1) {
    const {data} = await axios(`https://pixabay.com/api/`, {
        params: {
            key: API,
            q: query,
            image_type: "photo",
            orientation: "horizontal",
            safesearch: true,
            page,
            per_page: 150,
        }
    });
    return data;
}

export default getImagesByQuery