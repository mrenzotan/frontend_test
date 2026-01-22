export type RandomUser = {
  name: {
    first: string;
    last: string;
  };
  picture: {
    large: string;
    medium: string;
    thumbnail: string;
  };
};

export type RandomUserResponse = {
  results: RandomUser[];
};
