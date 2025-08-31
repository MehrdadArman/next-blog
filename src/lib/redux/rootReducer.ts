import { combineReducers } from "redux";

import articlesReducer from "./articles/slice";


const rootReducer = combineReducers({
  articles: articlesReducer,
});

export default rootReducer;