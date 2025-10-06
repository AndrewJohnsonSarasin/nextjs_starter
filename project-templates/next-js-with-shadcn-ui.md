# Working with shadcn/ui in Your Next.js Project

This guide builds upon the `foundation-next-js-project.md` and provides a deeper dive into working with `shadcn/ui`. It covers best practices for adding, organizing, and customizing components.

## 1. The shadcn/ui Philosophy

It's important to understand that `shadcn/ui` is **not a component library**. It's a collection of reusable components that you can copy and paste into your apps. When you use the `shadcn/ui` CLI, you are not installing a dependency; you are adding the source code of the components directly into your project. This means **you own the code**, giving you full control over its styling, behavior, and API.

## 2. Adding New Components

The `foundation-next-js-project.md` guide covers the initial setup. To add new components, you use the `shadcn-ui@latest add` command:

```bash
npx shadcn-ui@latest add button card dialog
```

This command will add the `Button`, `Card`, and `Dialog` components to your project. You will find their source code in the `src/components/ui` directory.

## 3. Organizing Your Components

A key best practice for building scalable applications is to create your own components that are composed of the base `shadcn/ui` components.

*   **`src/components/ui`**: This directory is for the base components provided by `shadcn/ui`. You generally shouldn't create new components directly in this folder, but you can edit the existing ones.

*   **`src/components`**: This is where you should create your own components. These components will often import and compose components from `src/components/ui` to build more complex UI elements specific to your application's domain.

**Example:** Creating a `UserProfile` component that uses `shadcn/ui`'s `Card` and `Avatar` components.

First, add the `avatar` component:

```bash
npx shadcn-ui@latest add avatar
```

Then, create your `UserProfile` component in `src/components/user-profile.tsx`:

```tsx
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface UserProfileProps {
  name: string;
  email: string;
  imageUrl: string;
}

export function UserProfile({ name, email, imageUrl }: UserProfileProps) {
  return (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>{name}</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center gap-4">
        <Avatar>
          <AvatarImage src={imageUrl} alt={name} />
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <p>{email}</p>
      </CardContent>
    </Card>
  );
}
```

## 4. Using Components in Pages

You can now import your custom components into your pages.

**Example:** Using the `UserProfile` component in `src/app/page.tsx`.

```tsx
import { UserProfile } from "@/components/user-profile";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <UserProfile
        name="John Doe"
        email="john.doe@example.com"
        imageUrl="https://github.com/shadcn.png"
      />
    </main>
  );
}
```

## 5. Customizing Components

Since you own the code for the `shadcn/ui` components, you can customize them to fit your needs. To do this, you can directly edit the files in the `src/components/ui` directory.

**Example:** Changing the default variant of the `Button` component.

Open `src/components/ui/button.tsx` and you will find the `buttonVariants` definition. You can change the default styles or add new variants.

## 6. Best Practices and General Knowledge

*   **Composition over Configuration:** The power of `shadcn/ui` lies in composition. Instead of passing many props to configure a component, you build your own components by composing the primitives provided by `shadcn/ui`.

*   **Server and Client Components:** Many `shadcn/ui` components that require interactivity (e.g., `Dialog`, `DropdownMenu`) will have the `"use client"` directive at the top of the file. This means they are Client Components. Components that don't require interactivity (e.g., `Card`, `Avatar`) can be used in both Server and Client Components.

*   **Theming:** You can customize the look and feel of your application by modifying the CSS variables in `src/app/globals.css` and the Tailwind CSS configuration in `tailwind.config.ts`.
