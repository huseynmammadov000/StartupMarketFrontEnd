const ProfilePhoto = ({ image, defaultImage }) => {
  return (
    <div className="flex items-center space-x-4 mb-8">
      <img
        src={image || defaultImage}
        alt="Profil"
        className="w-44 h-44 rounded-full object-cover border border-gray-300"
      />
    </div>
  );
};

export default ProfilePhoto;
