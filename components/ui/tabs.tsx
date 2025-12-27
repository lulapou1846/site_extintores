import React from 'react';

export const Tabs = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { defaultValue?: string }
>(({ className, defaultValue, ...props }, ref) => (
  <div ref={ref} className={className} {...props} />
));

Tabs.displayName = 'Tabs';

export const TabsList = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`flex gap-2 border-b border-gray-200 ${className || ''}`}
    {...props}
  />
));

TabsList.displayName = 'TabsList';

export const TabsTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { value?: string }
>(({ className, value, ...props }, ref) => (
  <button
    ref={ref}
    className={`px-4 py-2 border-b-2 border-transparent hover:border-gray-300 ${className || ''}`}
    {...props}
  />
));

TabsTrigger.displayName = 'TabsTrigger';

export const TabsContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { value?: string }
>(({ className, ...props }, ref) => (
  <div ref={ref} className={className} {...props} />
));

TabsContent.displayName = 'TabsContent';
