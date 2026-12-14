export const Numb = ({ List }) => {
  return (
    <div className="flex flex-col justify-center items-center">
      <div className=" w-[40px] h-[40px] border-1  rounded-4xl flex justify-center items-center mt-[20px]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-check preview-icon"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </div>
      <h2>Your list starts here</h2>
      <p>Add your first task above</p>
    </div>
  );
};
