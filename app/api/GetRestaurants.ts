import ApiManager from "./ApiManager";

export const GetRestaurants = async () => {
  try {
    const response = await ApiManager.get("/list");
    return response.data.restaurants;
  } catch (error) {
    console.log(error);
    return [];
  }
};