import { Drawer } from "expo-router/drawer";

export default function Layout() {
  return (
    <Drawer>
      <Drawer.Screen
        name="(tabs)" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: "Home",
          title: "Dashboard",
        }}
      />
      <Drawer.Screen
        name="announcements" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: "Announcements",
          title: "Announcements",
        }}
      />
      <Drawer.Screen
        name="about" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: "About",
          title: "About",
        }}
      />
      <Drawer.Screen
        name="help" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: "Help and support",
          title: "help and support",
        }}
      />
    </Drawer>
  );
}
