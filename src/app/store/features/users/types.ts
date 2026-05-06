export type UserData = {
  id: number;
  name: string;
  email: string;
};

export type TUserSlice = {
  data: UserData[];
  loading: boolean;
  error: string | null;
};
