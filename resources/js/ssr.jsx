import { createInertiaApp } from "@inertiajs/react";
import { renderToString } from "react-dom/server";
import { route } from "ziggy-js";
import Layout from "./Layout";
import AdminLayout from "./AdminLayout";

export default function render(page) {
    return createInertiaApp({
        page,
        render: renderToString,
        resolve: (name) => {
            const pages = import.meta.glob("./pages/**/*.jsx", { eager: true });
            const pageComponent = pages[`./pages/${name}.jsx`];

            // Determine if this is an admin route (but exclude login page)
            const isAdminRoute =
                name.startsWith("Admin/") && name !== "Admin/Login";
            const isAdminLogin = name === "Admin/Login";

            // Set the appropriate layout based on the route
            pageComponent.default.layout =
                pageComponent.default.layout ||
                ((page) => {
                    if (isAdminRoute) {
                        return <AdminLayout>{page}</AdminLayout>;
                    } else if (isAdminLogin) {
                        return page; // No layout for admin login
                    } else {
                        return <Layout>{page}</Layout>;
                    }
                });

            return pageComponent;
        },
        setup: ({ App, props }) => <App {...props} />,
    });
}
