import Banner from "../../components/banner/Banner";
import GoToBlogs from "../../components/goToBlogs/GoToBlogs";
import PopularBlog from "../../components/popularBlog/PopularBlog";
import Newsletter from "../newsletter/Newsletter";
import RecentBlogs from "../recentBlogs/RecentBlogs";

const Home = () => (
  <>
    <Banner />
    <RecentBlogs />
    <GoToBlogs />
    <Newsletter />
    <PopularBlog />
  </>
);

export default Home;
