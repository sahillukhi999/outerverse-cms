import type { GlobalConfig } from 'payload'
import { revalidateSite } from '../fields/shared'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Site' },
  access: { read: () => true },
  hooks: { afterChange: [revalidateSite] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Brand',
          fields: [
            { name: 'siteName', type: 'text', required: true, defaultValue: 'OuterVerse' },
            { name: 'logo', type: 'upload', relationTo: 'media', admin: { description: 'Logo mark (transparent PNG works best).' } },
            { name: 'showLoader', type: 'checkbox', defaultValue: true, label: 'Show the loading animation on first visit' },
          ],
        },
        {
          label: 'Header',
          fields: [
            {
              name: 'nav',
              type: 'array',
              label: 'Menu links',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', required: true, admin: { width: '40%' } },
                    { name: 'url', type: 'text', required: true, admin: { width: '60%', description: '/about, #team, or https://…' } },
                  ],
                },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'headerButtonLabel', type: 'text', defaultValue: 'Get in touch', admin: { width: '40%' } },
                { name: 'headerButtonUrl', type: 'text', defaultValue: '#contact', admin: { width: '60%' } },
              ],
            },
          ],
        },
        {
          label: 'Contact & social',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'email', type: 'email', admin: { width: '40%' } },
                { name: 'phone', type: 'text', admin: { width: '30%' } },
                { name: 'location', type: 'text', admin: { width: '30%' } },
              ],
            },
            {
              name: 'socials',
              type: 'array',
              label: 'Links bar above the footer',
              maxRows: 6,
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', required: true, admin: { width: '40%' } },
                    { name: 'url', type: 'text', required: true, admin: { width: '60%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Footer',
          fields: [
            { name: 'footerHeading', type: 'textarea', defaultValue: "Have a process AI should be running? Let's talk." },
            { name: 'footerText', type: 'textarea' },
            {
              type: 'row',
              fields: [
                { name: 'footerButtonLabel', type: 'text', admin: { width: '40%', description: 'Defaults to the contact email.' } },
                { name: 'footerButtonUrl', type: 'text', admin: { width: '60%' } },
              ],
            },
            { name: 'ribbonImages', type: 'upload', relationTo: 'media', hasMany: true, admin: { description: 'Images riding the orange ribbon. 6–10 works best.' } },
            {
              name: 'footerLocations',
              type: 'array',
              label: 'Locations tiles (footer)',
              admin: { description: 'Small tiles above the big text: flag, landmark, city and country.' },
              fields: [
                { type: 'row', fields: [
                  { name: 'city', type: 'text', required: true, admin: { width: '50%' } },
                  { name: 'country', type: 'text', admin: { width: '50%' } },
                ] },
                { type: 'row', fields: [
                  { name: 'flag', type: 'select', defaultValue: 'in', options: [{ label: 'India', value: 'in' }, { label: 'United Kingdom', value: 'gb' }, { label: 'Jordan', value: 'jo' }, { label: 'United Arab Emirates', value: 'ae' }], admin: { width: '50%' } },
                  { name: 'landmark', type: 'select', defaultValue: 'eye', options: [{ label: 'London Eye', value: 'eye' }, { label: 'Burj Khalifa (Dubai)', value: 'burj' }, { label: 'Petra Treasury (Jordan)', value: 'petra' }, { label: 'Surat Diamond Bourse', value: 'bourse' }], admin: { width: '50%' } },
                ] },
              ],
            },
            { name: 'bigText', type: 'text', defaultValue: 'OuterVerse Tech', admin: { description: 'The very large text at the bottom.' } },
            {
              name: 'footerLinks',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', required: true, admin: { width: '40%' } },
                    { name: 'url', type: 'text', required: true, admin: { width: '60%' } },
                  ],
                },
              ],
            },
            { name: 'copyright', type: 'text', defaultValue: '© 2026 OuterVerse Tech. All rights reserved.' },
          ],
        },
        {
          label: 'Legal',
          description: 'The "Contact us" details at the end of every legal page. The policies themselves are pages: Pages → Privacy, Terms, Cookies.',
          fields: [
            {
              name: 'legalContact',
              type: 'group',
              label: 'Legal contact',
              fields: [
                { type: 'row', fields: [
                  { name: 'name', type: 'text', admin: { width: '40%', description: 'Registered business name' } },
                  { name: 'address', type: 'text', admin: { width: '60%' } },
                ] },
                { type: 'row', fields: [
                  { name: 'phone', type: 'text', admin: { width: '40%', description: 'Leave empty to use the main phone number.' } },
                  { name: 'email', type: 'email', admin: { width: '60%', description: 'Leave empty to use the main email.' } },
                ] },
              ],
            },
          ],
        },
        {
          label: '404 page',
          fields: [
            {
              name: 'notFound',
              type: 'group',
              label: 'Page not found',
              fields: [
                { name: 'heading', type: 'text', defaultValue: 'This page drifted out of orbit.' },
                { name: 'text', type: 'text', defaultValue: 'The link may be old, or the page may have moved.' },
                { name: 'buttonLabel', type: 'text', defaultValue: 'Back to home', admin: { description: 'The button always goes to the home page.' } },
              ],
            },
          ],
        },
        {
          label: 'SEO defaults',
          fields: [
            { name: 'defaultTitle', type: 'text' },
            { name: 'defaultDescription', type: 'textarea' },
            { name: 'shareImage', type: 'upload', relationTo: 'media' },
          ],
        },
      ],
    },
  ],
}
