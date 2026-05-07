import Axios from "@/utils/axiosInstance";
import { manipulatePermissions } from "@/utils/managePermissions";

// access_token `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImNta2F3cWpsOTAwMDFibDZ4czJicjlpd2oiLCJpYXQiOjE3NzgxMzA0NzksImV4cCI6MTc3ODIxNjg3OX0.r5Ql8e9wxwUXftBHIl7zCI6ioa6ctZd-kEdxve1xt6M`;

export const getRolePermissions = async (id: string): Promise<any> => {
  try {
    const response = await Axios.get(`role-permissions/${id}`);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Something went wrong");
  }
};

const Home = async () => {
  let data = null;
  let error = "";

  try {
    data = await getRolePermissions("cmkawqjls90001bl6xs2br9iwj");
    const manipulatedData = manipulatePermissions(data);
    console.log("Manipulated Permissions:", manipulatedData);
  } catch (err: any) {
    error = err.message;
  }

  return (
    <div>
      {error ? (
        <p>{error}</p>
      ) : (
        <>
          <p>HOME BASE END POINT OF THE WEB APP</p>

          <pre>{JSON.stringify(data, null, 2)}</pre>
        </>
      )}
    </div>
  );
};

export default Home;
