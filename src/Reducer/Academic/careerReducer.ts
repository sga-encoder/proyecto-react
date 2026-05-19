import { Career } from "../../models/Pages/Academic/Career";
import { createBaseReducer, BaseState, BaseAction } from "../BaseReducer";

export type CareerFilterState = {
  search: string;
  status: string;
};

export type CareerState = BaseState<Career, Career, CareerFilterState>;
export type CareerAction = BaseAction<Career, Career, CareerFilterState>;

export const initialFilters: CareerFilterState = {
  search: "",
  status: "",
};

const { initialState, reducer } = createBaseReducer<Career, Career, CareerFilterState>(initialFilters);

export const initialCareerState = initialState;
export const careerReducer = reducer;