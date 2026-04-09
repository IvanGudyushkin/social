import {ITweet} from "@/shared/types/tweet.interface";

interface Props {
    tweet: ITweet
}
export function Tweet({tweet}: Props) {
    return <div className="border p-2">
        <p>{tweet.text}</p>
        <span>@{tweet.author}</span>
    </div>
}