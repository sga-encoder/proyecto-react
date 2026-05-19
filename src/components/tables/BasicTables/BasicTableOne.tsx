import TableComponent, { ColumnConfig } from "../TableComponent";
import { BadgeColor } from "../../ui/badge/Badge";

interface Order {
  id: number;
  user: {
    imgSrc: string;
    text: string;
    subText: string;
  };
  projectName: string;
  team: string[];
  status: string;
  budget: string;
}

const statusLogic = (status: string): BadgeColor =>
  status === "Active" ? "success" : status === "Pending" ? "warning" : "error";

const tableData: Order[] = [
  {
    id: 1,
    user: {
      imgSrc: "/images/user/user-17.jpg",
      text: "Lindsey Curtis",
      subText: "Web Designer",
    },
    projectName: "Agency Website",
    team: [
      "/images/user/user-22.jpg",
      "/images/user/user-23.jpg",
      "/images/user/user-24.jpg",
    ],
    status: "Active",
    budget: "3.9K",
  },
  {
    id: 2,
    user: {
      imgSrc: "/images/user/user-18.jpg",
      text: "Kaiya George",
      subText: "Project Manager",
    },
    projectName: "Technology",
    team: ["/images/user/user-25.jpg", "/images/user/user-26.jpg"],
    status: "Pending",
    budget: "24.9K",
  },
  {
    id: 3,
    user: {
      imgSrc: "/images/user/user-17.jpg",
      text: "Zain Geidt",
      subText: "Content Writing",
    },
    projectName: "Blog Writing",
    team: ["/images/user/user-27.jpg"],
    status: "Active",
    budget: "12.7K",
  },
  {
    id: 4,
    user: {
      imgSrc: "/images/user/user-20.jpg",
      text: "Abram Schleifer",
      subText: "Digital Marketer",
    },
    projectName: "Social Media",
    team: [
      "/images/user/user-28.jpg",
      "/images/user/user-29.jpg",
      "/images/user/user-30.jpg",
    ],
    status: "Cancel",
    budget: "2.8K",
  },
  {
    id: 5,
    user: {
      imgSrc: "/images/user/user-21.jpg",
      text: "Carla George",
      subText: "Front-end Developer",
    },
    projectName: "Website",
    team: [
      "/images/user/user-31.jpg",
      "/images/user/user-32.jpg",
      "/images/user/user-33.jpg",
    ],
    status: "Active",
    budget: "4.5K",
  },
];

export default function BasicTableOne() {
  const columns: ColumnConfig[] = [
    { label: "Usuario", key: "user", type: "imgText" },
    { label: "Proyecto", key: "projectName", type: "text" },
    { label: "Equipo", key: "team", type: "multiImg" },
    { 
      label: "Estado", 
      key: "status", 
      type: "status", 
      render: (row: any) => ({ 
        status: row.status, 
        text: row.status, 
        statusLogic 
      }) 
    },
    { label: "Presupuesto", key: "budget", type: "text" },
  ];

  return <TableComponent columns={columns} data={tableData} />;
}
