"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import useSWR, { mutate } from "swr";
import Avatar from "boring-avatars";
import {
  FaRegCircleXmark,
  FaLocationDot,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa6";

import Modal from "./modal";
import { User } from "./types/user";
import { RandomUserResponse } from "./types/random-user";
import { API_ENDPOINTS, fetcher } from "./services/api";
import UserSkeleton from "./components/UserSkeleton";

const Gallery = () => {
  // Fetch users with SWR
  const { data: users, error, isLoading } = useSWR<User[]>(
    API_ENDPOINTS.users,
    fetcher
  );

  // Fetch random user avatars
  const { data: avatarData } = useSWR<RandomUserResponse>(
    users ? API_ENDPOINTS.randomUsers : null,
    fetcher
  );

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Enrich users with avatar images
  const enrichedUsers = useMemo(() => {
    if (!users) return null;
    return users.map((user, index) => ({
      ...user,
      avatar: avatarData?.results[index]?.picture.large,
    }));
  }, [users, avatarData]);

  const handleModalOpen = (id: number) => {
    if (!enrichedUsers) return;
    
    const user = enrichedUsers.find((item) => item.id === id) || null;

    if (user) {
      setSelectedUser(user);
      setIsModalOpen(true);
    }
  };

  const handleModalClose = () => {
    setSelectedUser(null);
    setIsModalOpen(false);
  };

  const handleRetry = () => {
    mutate(API_ENDPOINTS.users);
  };

  // Loading state with skeleton
  if (isLoading) {
    return (
      <div className="user-gallery">
        <h1 className="heading">Users</h1>
        <div className="items">
          {Array(9).fill(0).map((_, i) => (
            <UserSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  // Error state with retry
  if (error) {
    return (
      <div className="user-gallery">
        <h1 className="heading">Users</h1>
        <div className="error-state">
          <p>Failed to load users. Please try again later.</p>
          <p className="error-message">{error.message}</p>
          <button onClick={handleRetry}>Retry</button>
        </div>
      </div>
    );
  }

  // No data state
  if (!enrichedUsers || enrichedUsers.length === 0) {
    return (
      <div className="user-gallery">
        <h1 className="heading">Users</h1>
        <div className="empty-state">
          <p>No users found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-gallery">
      <h1 className="heading">Users</h1>
      <div className="items">
        {enrichedUsers.map((user, index) => (
          <div
            className="item user-card"
            key={user.id}
            onClick={() => handleModalOpen(user.id)}
          >
            <div className="body">
              {user.avatar ? (
                <Image 
                  src={user.avatar} 
                  alt={user.name}
                  className="user-avatar"
                  width={96}
                  height={96}
                  unoptimized
                />
              ) : (
                <Avatar
                  size={96}
                  name={user.name}
                  variant="marble"
                  colors={["#92A1C6", "#146A7C", "#F0AB3D", "#C271B4", "#C20D90"]}
                />
              )}
            </div>
            <div className="info">
              <div className="name">{user.name}</div>
              <div className="company">{user.company.name}</div>
            </div>
          </div>
        ))}
        <Modal isOpen={isModalOpen} onClose={handleModalClose}>
          <div className="user-panel">
            <div className="header">
              <div
                role="button"
                tabIndex={0}
                className="close"
                onClick={handleModalClose}
              >
                <FaRegCircleXmark size={32} />
              </div>
            </div>
            <div className="body">
              {selectedUser && (
                <div className="user-info info">
                  <div className="avatar">
                    <Avatar
                      size={240}
                      name={selectedUser.name}
                      variant="marble"
                      colors={[
                        "#92A1C6",
                        "#146A7C",
                        "#F0AB3D",
                        "#C271B4",
                        "#C20D90",
                      ]}
                    />
                  </div>
                  <div className="name">
                    {selectedUser.name} ({selectedUser.username})
                  </div>
                  <div className="field">
                    <FaLocationDot className="icon" />
                    <div className="data">{`${selectedUser.address.street}, ${selectedUser.address.suite}, ${selectedUser.address.city}`}</div>
                  </div>
                  <div className="field">
                    <FaPhone className="icon" />
                    <div className="value">{selectedUser.phone}</div>
                  </div>
                  <div className="fields">
                    <FaEnvelope className="icon" />
                    <div className="value">{selectedUser.email}</div>
                  </div>
                  <div className="company">
                    <div className="name">{selectedUser.company.name}</div>
                    <div className="catchphrase">
                      {selectedUser.company.catchPhrase}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default Gallery;
