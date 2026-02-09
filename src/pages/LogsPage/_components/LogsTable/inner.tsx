import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Spinner,
  Avatar,
  Image,
} from "@nextui-org/react";
import noPic from "../../../../assets/students/noPic.svg";
import noPicDark from "../../../../assets/LogsAsessts/dark-person.svg";
import HeadsetImage from "../../../../assets/Landing/HeadsetCard/headset.png";
import { useThemeStore } from "../../../../stores/ThemeStore";
import useTranslationStore from "@/stores/LanguageStore";

type LogsTableItemProps = {
  loading: boolean;
  logs: any[];
};

const LogsTableItem = ({ loading, logs }: LogsTableItemProps) => {
  const { dark } = useThemeStore();
  const { language, getTranslation } = useTranslationStore();

  const ReadableDate = (date: string) => {
    return new Date(date).toLocaleString();
  };

  const rewriteLogs = (action: string, user: any, admin: any) => {
    // English formatting
    if (language !== "ar") {
      let newAction = action;

      // Add bold styling to user/admin names and color-code actions
      if (user) {
        newAction = newAction
          .replace(
            /^Created/,
            `<span style="font-weight: bold;">${user.roles?.name || ""} ${user.name}</span> <span style="color: #2DEC4C; font-weight: bold;">Created</span>`,
          )
          .replace(
            /^Updated/,
            `<span style="font-weight: bold;">${user.roles?.name || ""} ${user.name}</span> <span style="color: #F98535; font-weight: bold;">Updated</span>`,
          )
          .replace(
            /^Create/,
            `<span style="font-weight: bold;">${user.roles?.name || ""} ${user.name}</span> <span style="color: #2DEC4C; font-weight: bold;">Created</span>`,
          )
          .replace(
            /^Update/,
            `<span style="font-weight: bold;">${user.roles?.name || ""} ${user.name}</span> <span style="color: #F98535; font-weight: bold;">Updated</span>`,
          )
          .replace(
            /^Start/,
            `<span style="font-weight: bold;">${user.roles?.name || ""} ${user.name}</span> <span style="color: #2DEC4C; font-weight: bold;">Started</span>`,
          )
          .replace(
            /^Deleted/,
            `<span style="font-weight: bold;">${user.roles?.name || ""} ${user.name}</span> <span style="color: #FB3471; font-weight: bold;">Deleted</span>`,
          )
          .replace(
            /^Removed/,
            `<span style="font-weight: bold;">${user.roles?.name || ""} ${user.name}</span> <span style="color: #FB3471; font-weight: bold;">Removed</span>`,
          )
          .replace(
            /^Added/,
            `<span style="font-weight: bold;">${user.roles?.name || ""} ${user.name}</span> <span style="color: #2DEC4C; font-weight: bold;">Added</span>`,
          );
      } else if (admin) {
        newAction = newAction
          .replace(
            /^Created/,
            `<span style="font-weight: bold;">Admin ${admin.name}</span> <span style="color: #2DEC4C; font-weight: bold;">Created</span>`,
          )
          .replace(
            /^Updated/,
            `<span style="font-weight: bold;">Admin ${admin.name}</span> <span style="color: #F98535; font-weight: bold;">Updated</span>`,
          )
          .replace(
            /^Create/,
            `<span style="font-weight: bold;">Admin ${admin.name}</span> <span style="color: #2DEC4C; font-weight: bold;">Created</span>`,
          )
          .replace(
            /^Update/,
            `<span style="font-weight: bold;">Admin ${admin.name}</span> <span style="color: #F98535; font-weight: bold;">Updated</span>`,
          )
          .replace(
            /^Start/,
            `<span style="font-weight: bold;">Admin ${admin.name}</span> <span style="color: #2DEC4C; font-weight: bold;">Started</span>`,
          );
      }

      // Color code login/logout actions
      newAction = newAction.replace(
        /logged in/gi,
        '<span style="color: #2DEC4C; font-weight: bold;">logged in</span>',
      );
      newAction = newAction.replace(
        /logged out/gi,
        '<span style="color: #FB3471; font-weight: bold;">logged out</span>',
      );

      return newAction;
    }

    let newAction = action
      .replace("user", "المستخدم")
      .replace("student", "طالب")
      .replace("logged in", "قام بتسجيل الدخول")
      .replace("logged out", "قام بتسجيل الخروج")
      .replace("using", "بإستخدام")
      .replace("on device number", "علي نظارة افتراضيه رقم")
      .replace("device", "نظارة افتراضية رقم")
      .replace("role", " صلاحية")
      .replace("excel file", "ملف اكسل")
      .replace("LiquidViscosity", "لزوجة السائل")
      .replace("DensityOfWood", "كثافة الخشب")
      .replace("EffectiveUseOfBunsenBurner", " استخدام موقد بنسن ")
      .replace("VolumeCalculation", "تحديد الحجم")
      .replace("FullCourse", " الدروه كاملة لتجربه")
      .replace("StartTraining", "التدريب لتجربه")
      .replace("Practical", "الاختبار العملي لتجربه")
      .replace("Theoretical", "الاختبار النظري لتجربه")
      .replace("School", "مدرسة :")
      .replace("Organisation", "المؤسسة :")
      .replace("to", "إلي")
      .replace("from", "من")
      .replace("section", "فصل")
      .replace("grade", "صف")
      .replace("stage", "مرحلة")
      .replace("via bulk upload", "من خلال رفع جماعي");

    if (user) {
      newAction = newAction
        .split("Created")
        .join(
          `قام <span style="font-weight: bold;"> ${user.roles?.name || ""} ${user.name} </span>  بإنشاء`,
        )
        .split("Updated")
        .join(
          `قام <span style="font-weight: bold;"> ${user?.roles?.name || ""} ${user?.name} </span> بتحديث`,
        )
        .split("Create")
        .join(
          `قام <span style="font-weight: bold;"> ${user?.roles?.name || ""} ${user?.name} </span>  بإنشاء`,
        )
        .split("Update")
        .join(
          `قام <span style="font-weight: bold;"> ${user?.roles?.name || ""} ${user?.name} </span> بتحديث`,
        )
        .split("Start")
        .join(
          `قام <span style="font-weight: bold;"> ${user?.roles?.name || ""} ${user?.name} </span> ببدء `,
        )
        .split("Deleted")
        .join(
          `قام <span style="font-weight: bold;"> ${user?.roles?.name || ""} ${user?.name} </span> بحذف `,
        )
        // .split("Delete")
        // .join(
        //   `قام <span style="font-weight: bold;"> ${user?.roles?.name || ""} ${user?.name} </span> بحذف `,
        // )
        // .split("Remove")
        // .join(
        //   `قام <span style="font-weight: bold;"> ${user?.roles?.name || ""} ${user?.name} </span> بحذف `,
        // )
        .split("Removed")
        .join(
          `قام <span style="font-weight: bold;"> ${user?.roles?.name || ""} ${user?.name} </span> بحذف `,
        )
        .split("Added")
        .join(
          `قام <span style="font-weight: bold;"> ${user?.roles?.name || ""} ${user?.name} </span> بإضافة `,
        );
    } else if (admin) {
      newAction = newAction
        .split("Created")
        .join(
          `قام <span style="font-weight: bold;"> كبير المشرفين ${admin.name}</span> بإنشاء`,
        )
        .split("Updated")
        .join(
          `قام <span style="font-weight: bold;"> كبير المشرفين ${admin.name}</span> بتحديث`,
        )
        .split("Create")
        .join(
          `قام <span style="font-weight: bold;"> كبير المشرفين ${admin.name}</span> بإنشاء`,
        )
        .split("Update")
        .join(
          `قام <span style="font-weight: bold;"> كبير المشرفين ${admin.name}</span> بتحديث`,
        )
        .split("Start")
        .join(
          `قام <span style="font-weight: bold;"> كبير المشرفين ${admin.name}</span> ببدء `,
        );
    }

    // Change the color of the word "بانشاء" to green
    const regex = new RegExp("بإنشاء", "g");
    newAction = newAction.replace(
      regex,
      '<span style="color: #2DEC4C; font-weight: bold;">بإنشاء</span>',
    );
    newAction = newAction.replace(
      "بتحديث",
      '<span style="color: #F98535; font-weight: bold;">بتحديث</span>',
    );
    newAction = newAction.replace(
      "قام بتسجيل الدخول",
      '<span style="color: #2DEC4C; font-weight: bold;">قام بتسجيل الدخول</span>',
    );
    newAction = newAction.replace(
      "قام بتسجيل الخروج",
      '<span style="color: #FB3471; font-weight: bold;">قام بتسجيل الخروج</span>',
    );
    newAction = newAction.replace(
      "ببدء",
      '<span style="color: #2DEC4C; font-weight: bold;">ببدء</span>',
    );
    newAction = newAction.replace(
      "بحذف",
      '<span style="color: #FB3471; font-weight: bold;">بحذف</span>',
    );
    newAction = newAction.replace(
      "بإضافة",
      '<span style="color: #2DEC4C; font-weight: bold;">بإضافة</span>',
    );

    return newAction;
  };

  return (
    <Table
      classNames={{
        base: "w-full",
        th: "hidden invisible border-none",
        tbody: "bg-gray-50 dark:bg-[#1e2330]",
        wrapper:
          "bg-gray-50 dark:bg-[#1e2330] shadow-none rounded-xl overflow-hidden",
        tr: "pt-4 hover:bg-gray-100/50 dark:hover:bg-white/5 transition-colors duration-200",
      }}
      style={{
        direction: language === "ar" ? "rtl" : "ltr",
      }}
    >
      <TableHeader className="hidden invisible">
        <TableColumn>Avatar</TableColumn>
        <TableColumn>action</TableColumn>
      </TableHeader>
      <TableBody
        isLoading={loading}
        loadingContent={<Spinner color="primary" />}
        emptyContent={
          <div className="py-8 text-center text-gray-500 dark:text-gray-400">
            {getTranslation("no_logs") || "No logs found"}
          </div>
        }
      >
        {logs.map((log, index) => {
          return (
            <TableRow
              key={log.createdAt + index}
              className={`
                ${
                  index !== logs.length - 1 &&
                  "border-b border-gray-200/50 dark:border-gray-700/30"
                }
                ${index === 0 ? "pt-0" : "py-4"}
              `}
            >
              <TableCell className="py-4">
                {log?.action.includes("logged") ||
                log?.action.includes("Start") ? (
                  <div
                    className="
                      w-14 h-14
                      bg-gradient-to-br from-primary/10 to-emerald-400/10
                      rounded-xl
                      flex items-center justify-center
                      border border-primary/20
                    "
                  >
                    <Image src={HeadsetImage} width={40} height={40} />
                  </div>
                ) : (
                  <div
                    className="
                      w-14 h-14
                      bg-gray-100 dark:bg-white/10
                      rounded-xl
                      flex items-center justify-center
                      border border-gray-200/50 dark:border-gray-700/30
                    "
                  >
                    {log.user && log.user.imageUrl ? (
                      <Avatar
                        className="w-10 h-10"
                        src={`${import.meta.env.VITE_API_URL}${log.user?.imageUrl}`}
                        fallback={noPic}
                      />
                    ) : (
                      <img
                        src={dark ? noPicDark : noPic}
                        alt=""
                        className="w-8 h-8"
                      />
                    )}
                  </div>
                )}
              </TableCell>
              <TableCell className="py-4">
                <div className="flex flex-col gap-y-2 text-start text-gray-800 dark:text-white">
                  <span
                    className="text-sm leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: rewriteLogs(log?.action, log?.user, log?.admin),
                    }}
                  ></span>
                  <span
                    className="text-xs text-gray-500 dark:text-gray-400 text-end"
                    style={{
                      direction: "ltr",
                    }}
                  >
                    {ReadableDate(log?.createdAt)}
                  </span>
                </div>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export default LogsTableItem;
