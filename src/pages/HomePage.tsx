import { Link } from "react-router-dom";
import { courseLevels } from "../data/courseStructure";

export function HomePage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center gap-8 px-4 py-12">
      <div className="text-center">
        <p className="coptic text-3xl text-amber-700">ⲧⲁⲥⲡⲉ ⲛ̀ⲣⲉⲙⲛ̀ⲭⲏⲙⲓ</p>
        <h1 className="mt-2 text-3xl font-bold text-stone-800">تعلّم اللغة القبطية</h1>
        <p className="mt-2 text-stone-500">من أول الحروف لحد تكوين الجمل والمحادثات</p>
      </div>

      <div className="flex w-full flex-col gap-3">
        {courseLevels.map((level) => {
          const isAvailable = level.status === "available";
          const content = (
            <div
              className={`flex items-center justify-between rounded-2xl border px-6 py-5 transition-colors ${
                isAvailable
                  ? "border-amber-200 bg-white hover:border-amber-400 hover:shadow-sm"
                  : "border-stone-200 bg-stone-50 opacity-60"
              }`}
            >
              <div className="text-right">
                <h2 className="font-semibold text-stone-800">
                  {level.order}. {level.titleArabic}
                </h2>
                <p className="mt-1 text-sm text-stone-500">{level.descriptionArabic}</p>
              </div>
              <span
                className={`shrink-0 rounded-full px-3 py-1 text-xs ${
                  isAvailable ? "bg-amber-700 text-white" : "bg-stone-200 text-stone-500"
                }`}
              >
                {isAvailable ? "ابدأ" : "قريبًا"}
              </span>
            </div>
          );

          return isAvailable ? (
            <Link key={level.id} to={level.path!}>
              {content}
            </Link>
          ) : (
            <div key={level.id}>{content}</div>
          );
        })}
      </div>

      <Link to="/sources" className="text-sm text-stone-400 hover:text-amber-700">
        المصادر اللي بنعتمد عليها
      </Link>
    </div>
  );
}
