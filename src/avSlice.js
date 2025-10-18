import { createSlice } from "@reduxjs/toolkit";

export const avSlice = createSlice({
  name: "av",
  initialState: [
    {
      img: "https://pixabay.com/images/download/business-20031_640.jpg",
      name: "Projectors",
      cost: 200,
      quantity: 0,
  },
  {
      img: "https://pixabay.com/images/download/speakers-4109274_640.jpg",
      name: "Speaker",
      cost: 35,
      quantity: 0,
  },
  {
      img: "https://pixabay.com/images/download/public-speaking-3926344_640.jpg",
      name: "Microphones",
      cost: 45,
      quantity: 0,
  },
  {
      img: "https://pixabay.com/images/download/whiteboard-2903269_640.png",
      name: "Whiteboards",
      cost: 80,
      quantity: 0,
  },

  {
      img: "https://img.freepik.com/free-photo/ball-pen-clipboard-with-papers_23-2147688649.jpg",
      name: "Ballpen with Clipboards Papers",
      cost: 80,
      quantity: 0,
  },

  ],


  reducers: {
    incrementAvQuantity: (state, action) => {
      const {payload} = action;
      state[payload].quantity++;

    },
    decrementAvQuantity: (state, action) => {
       const {payload:index} = action;
       if(state[index] && state[index].quantity > 0){
        state[index].quantity--;
      }
    },
  },
});

export const { incrementAvQuantity, decrementAvQuantity } = avSlice.actions;

export default avSlice.reducer;
