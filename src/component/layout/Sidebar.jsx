import Link from "next/link";
import { MENU_ITEMS } from "../../utils/roles";

export default function Sidebar({ role }) {
  console.log("✌️role --->", role);
  const menu = MENU_ITEMS[role] || [];
  console.log("✌️menu --->", menu);

  return (
    <div className="bg-gray-800 text-white w-64 h-screen p-4">
      <h2 className="text-xl font-bold mb-6 text-center">PMS</h2>
      <ul>
        {menu
          .filter((item) => item.path)
          .map((item, idx) => (
            <li key={idx} className="mb-4">
              <Link href={item.path} className="hover:text-yellow-400">
                {item.name}
              </Link>
            </li>
          ))}
      </ul>
    </div>
  );
}
