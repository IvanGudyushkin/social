import {Tweet} from "@/components/Tweet";
import {tweets} from "@/shared/data/Tweets.data";

export default function Home() {
  return (

      <div className="min-h-screen flex justify-center px-4 py-8">
          <div className="w-full max-w-xl">
              <h1 className="text-3xl font-bold mb-6">
                  Главная страница
              </h1>
              <div className="gap-6 flex flex-col">
                  <h3 className="text-xl">Добро пожаловать на главную страницу!</h3>
                  <p>Здесь вы можете просмотреть информацию о постах проекта!</p>
              </div>
          </div>
      </div>


  );
}
