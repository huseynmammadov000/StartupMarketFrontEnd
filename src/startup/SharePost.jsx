const SharePost = ({socialMedia}) => {
  return (
    <>
      {socialMedia?.linkedIn && (
        <a
        href={socialMedia?.linkedIn}
        aria-label="social-share"
        className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-gray-light text-body-color duration-300 hover:bg-primary hover:text-white dark:bg-gray-dark dark:hover:bg-primary sm:ml-3"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          className="fill-current"
        >
          <path d="M14.3442 0H1.12455C0.499798 0 0 0.497491 0 1.11936V14.3029C0 14.8999 0.499798 15.4222 1.12455 15.4222H14.2942C14.919 15.4222 15.4188 14.9247 15.4188 14.3029V1.09448C15.4688 0.497491 14.969 0 14.3442 0ZM4.57316 13.1089H2.29907V5.7709H4.57316V13.1089ZM3.42362 4.75104C2.67392 4.75104 2.09915 4.15405 2.09915 3.43269C2.09915 2.71133 2.69891 2.11434 3.42362 2.11434C4.14833 2.11434 4.74809 2.71133 4.74809 3.43269C4.74809 4.15405 4.19831 4.75104 3.42362 4.75104ZM13.1947 13.1089H10.9206V9.55183C10.9206 8.7061 10.8956 7.58674 9.72108 7.58674C8.52156 7.58674 8.34663 8.53198 8.34663 9.47721V13.1089H6.07255V5.7709H8.29665V6.79076H8.32164C8.64651 6.19377 9.37122 5.59678 10.4958 5.59678C12.8198 5.59678 13.2447 7.08925 13.2447 9.12897V13.1089H13.1947Z" />
        </svg>
      </a>
      )}
    {
      socialMedia?.twitter && (
        <a
        href={socialMedia?.twitter}
        aria-label="social-share"
        className="mb-3 ml-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-gray-light text-body-color duration-300 hover:bg-primary hover:text-white dark:bg-gray-dark dark:hover:bg-primary"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 22 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.9831 19.25L9.82094 13.3176L4.61058 19.25H2.40625L8.843 11.9233L2.40625 2.75H8.06572L11.9884 8.34127L16.9034 2.75H19.1077L12.9697 9.73737L19.6425 19.25H13.9831ZM16.4378 17.5775H14.9538L5.56249 4.42252H7.04674L10.808 9.6899L11.4584 10.6039L16.4378 17.5775Z"
            fill="currentColor"
          />
        </svg>
      </a>
      )
    }
      
      {socialMedia?.facebook && (
        <a
        href={socialMedia?.facebook}
        aria-label="social-share"
        className="mb-3 ml-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-gray-light text-body-color duration-300 hover:bg-primary hover:text-white dark:bg-gray-dark dark:hover:bg-primary"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 22 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.1 10.4939V7.42705C12.1 6.23984 13.085 5.27741 14.3 5.27741H16.5V2.05296L13.5135 1.84452C10.9664 1.66676 8.8 3.63781 8.8 6.13287V10.4939H5.5V13.7183H8.8V20.1667H12.1V13.7183H15.4L16.5 10.4939H12.1Z"
            fill="currentColor"
          />
        </svg>
      </a>
      )}
      
      {socialMedia?.youTube && (
        <a
        href={socialMedia?.youTube}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        className="mb-3 ml-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-gray-light text-body-color duration-300 hover:bg-primary hover:text-white dark:bg-gray-dark dark:hover:bg-primary"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 576 512"
          className="w-6 h-6"
          fill="currentColor"
        >
          <path d="M549.655 124.083c-6.281-23.571-24.812-42.073-48.464-48.344C450.829 64 288 64 288 64S125.171 64 74.809 75.739c-23.652 6.271-42.183 24.773-48.464 48.344C16 174.245 16 256 16 256s0 81.755 10.345 131.917c6.281 23.571 24.812 42.073 48.464 48.344C125.171 448 288 448 288 448s162.829 0 213.191-11.739c23.652-6.271 42.183-24.773 48.464-48.344C560 337.755 560 256 560 256s0-81.755-10.345-131.917zM232 337V175l142 81-142 81z" />
        </svg>
      </a>
      )}
   {
    socialMedia?.tikTok && (
      <a
      href={socialMedia?.tikTok}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="TikTok"
      className="mb-3 ml-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-gray-light text-body-color duration-300 hover:bg-primary hover:text-white dark:bg-gray-dark dark:hover:bg-primary"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 448 512"
        className="w-6 h-6"
        fill="currentColor"
      >
        <path d="M448 209.9c-24.3 2.6-48.3-3.9-68.3-17.1v97.6c0 52.3-20.6 102-57.3 138.7-36.8 36.8-86.4 57.2-138.7 57.2-72.7 0-137.1-40.6-171.5-99.7 13.1 1.6 26.3 1.3 39.3-1 33.1 35.7 79.9 57.8 132.2 57.8 42.3 0 82.2-16.5 112.1-46.4 29.8-29.8 46.4-69.8 46.4-112.1V128h64.1c-1.8-10.3-2.7-20.7-2.7-31.3h-.1c-17.1-9.3-32.2-22.6-44.2-38.5-11.6-15.4-20.6-32.8-26.8-51.2h-59.2V320c0 14.5-5.8 28.5-16 38.7-10.2 10.2-24.2 16-38.7 16-14.5 0-28.5-5.8-38.7-16-10.2-10.2-16-24.2-16-38.7s5.8-28.5 16-38.7c8.4-8.4 19.1-14 30.7-15.5V163c-19.9 1.6-38.9 8.9-55.2 21.1-12.2 9-22.6 20.2-31.3 32.8-15.4 22.2-25.1 47.7-27.9 74.3-3.2 29.3 1.7 59.4 14.2 86.3 12.6 27.1 31.7 50.7 55.7 67.9 24.1 17.3 52.2 27.5 81.4 29.8 28.9 2.2 58.2-3.2 84.8-15.9 26.5-12.6 50.1-31.1 68.7-53.9 18.4-22.6 31.6-48.9 38.6-76.9 7.2-28.9 8.4-59.3 3.5-88.7z" />
      </svg>
    </a>
    )
   }
   {
    socialMedia?.instagram && (
      <a
      href={socialMedia?.instagram}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram"
      className="mb-3 ml-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-gray-light text-body-color duration-300 hover:bg-primary hover:text-white dark:bg-gray-dark dark:hover:bg-primary"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 448 512"
        className="w-6 h-6"
        fill="currentColor"
      >
        <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9 114.9-51.3 114.9-114.9S287.7 141 224.1 141zm0 189.8c-41.4 0-74.9-33.5-74.9-74.9s33.5-74.9 74.9-74.9 74.9 33.5 74.9 74.9-33.5 74.9-74.9 74.9zm146.4-194.3c0 14.8-12 26.8-26.8 26.8s-26.8-12-26.8-26.8 12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-.9-19.2-5.2-36.2-14.1-51.9a91.4 91.4 0 0 0-20.9-27.6 91.4 91.4 0 0 0-27.6-20.9c-15.7-8.9-32.7-13.2-51.9-14.1-20.5-.9-26.9-1.1-79.2-1.1s-58.8.2-79.2 1.1c-19.2.9-36.2 5.2-51.9 14.1a91.4 91.4 0 0 0-27.6 20.9 91.4 91.4 0 0 0-20.9 27.6c-8.9 15.7-13.2 32.7-14.1 51.9-.9 20.5-1.1 26.9-1.1 79.2s.2 58.8 1.1 79.2c.9 19.2 5.2 36.2 14.1 51.9a91.4 91.4 0 0 0 20.9 27.6 91.4 91.4 0 0 0 27.6 20.9c15.7 8.9 32.7 13.2 51.9 14.1 20.5.9 26.9 1.1 79.2 1.1s58.8-.2 79.2-1.1c19.2-.9 36.2-5.2 51.9-14.1a91.4 91.4 0 0 0 27.6-20.9 91.4 91.4 0 0 0 20.9-27.6c8.9-15.7 13.2-32.7 14.1-51.9.9-20.5 1.1-26.9 1.1-79.2s-.2-58.8-1.1-79.2zM398.8 388c-7.8 19.5-22.9 34.6-42.4 42.4-29.4 11.7-99.2 9-132.3 9s-102.9 2.6-132.3-9c-19.5-7.8-34.6-22.9-42.4-42.4-11.7-29.4-9-99.2-9-132.3s-2.6-102.9 9-132.3c7.8-19.5 22.9-34.6 42.4-42.4 29.4-11.7 99.2-9 132.3-9s102.9-2.6 132.3 9c19.5 7.8 34.6 22.9 42.4 42.4 11.7 29.4 9 99.2 9 132.3s2.6 102.9-9 132.3z" />
      </svg>
    </a>
    )
   }
    </>
  );
};

export default SharePost;
