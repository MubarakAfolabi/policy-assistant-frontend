export default function DocumentUpload() {
  return (
    <div className="flex justify-between border border-dashed p-4 rounded-md w-full max-w-3xl mx-auto">
      <div>
        <div>Try your own policy</div>
        <p>One PDF, MD or TXT file. Do not upload confidential documents.</p>
      </div>
      <button className="bg-surface border border-line font-semibold py-2 px-4 rounded-lg cursor-pointer">
        Choose file
      </button>
    </div>
  );
}
