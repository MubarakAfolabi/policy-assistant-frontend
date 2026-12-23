import UploadButton from "@/component/library/UploadButton";
import UploadNotice from "@/component/library/UploadNotice";

export default function DocumentUpload() {
  return (
    <div className="border border-dashed p-4 rounded-md w-full max-w-3xl mx-auto space-y-2">
      <div className="flex justify-between gap-4">
        <div>
          <div>Try your own policy</div>
          <p>
            One PDF, MD or TXT file. Its text is sent to third-party AI services,
            so do not upload confidential documents.
          </p>
        </div>
        <UploadButton className="bg-surface border border-line font-semibold py-2 px-4 rounded-lg cursor-pointer shrink-0">
          Choose file
        </UploadButton>
      </div>
      <UploadNotice />
    </div>
  );
}
