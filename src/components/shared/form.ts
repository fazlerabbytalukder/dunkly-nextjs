/** Webflow form classes as Tailwind strings (.form_label, .form_input, .form_submit, .form_success, .form_error, .text_link) */
export const formLabel = 'mb-2 block text-[15px] font-bold text-cocoa';
const fieldBase =
  'mb-[18px] block w-full rounded-2xl border-2 border-cocoa bg-white px-[18px] text-[17px] font-medium leading-[1.42857] text-cocoa outline-none placeholder:text-[#999] focus:border-sprinkle';
/** .form_input (Webflow .w-input keeps 8px vertical padding) */
export const formInput = `${fieldBase} h-[54px] py-2`;
/** .form_input.is-area */
export const formTextarea = `${fieldBase} h-[140px] py-3.5`;
export const formSubmit =
  'mt-1.5 h-[58px] cursor-pointer rounded-full border-2 border-cocoa bg-cocoa px-7 py-[9px] text-[18px] font-bold text-cream shadow-caramel-6 transition-[transform,box-shadow] duration-350 ease-bounce hover:-translate-y-[3px] hover:shadow-[0_9px_0_0_#f2a541] active:translate-y-[5px] active:shadow-[0_1px_0_0_#f2a541]';
export const formSuccess =
  'rounded-small border-2 border-cocoa bg-pink px-5 py-4 text-left text-[16px] font-bold text-cocoa';
export const formError = 'mt-3 rounded-small bg-caramel px-[18px] py-3 text-[15px] font-semibold text-cocoa';
export const textLink =
  'font-bold text-cocoa underline decoration-sprinkle decoration-2 underline-offset-4 transition-colors duration-200 hover:text-sprinkle';
