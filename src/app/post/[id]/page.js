import PostPage, { postMetadata } from "@/components/PostPage";

export function generateMetadata(props) {
  return postMetadata(props);
}

export default function Page(props) {
  return <PostPage {...props} />;
}
