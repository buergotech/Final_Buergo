
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "../components/Navbar";
import RoomCard, { type Room } from "../components/RoomCard";
import AddonCard, { type Addon } from "../components/AddonCard";
import MealCard, { type Meal } from "../components/MealCard";
import DetailsModal, {
  type SelectedItem,
} from "../components/DetailsModal";

import {
  increaseQuantity,
  decreaseQuantity,
  setQuantity,
} from "../redux/selectionSlice";

import type { RootState, AppDispatch } from "../redux/store";

interface ProductSelectionPageProps {
  onBack: () => void;
}

type Section = "rooms" | "addons" | "meals";

const rooms: Room[] = [
  {
    id: "conference",
    name: "Conference Room",
    capacity: 15,
    price: 1500,
    image: "https://www.webex.com/content/dam/www/us/en/images/workspaces/large-meeting-room/modular/large-modular-hero-new.jpg",
  },
  {
    id: "auditorium",
    name: "Auditorium Hall",
    capacity: 200,
    price: 5500,
    image: "https://www.aum.edu.kw/azure/files/ContentPhotos/Photos/Conference-Hall-Section-3_092616..jpg?w=780&h=520&scale=both&mode=crop",
  },
  {
    id: "presentation",
    name: "Presentation Room",
    capacity: 50,
    price: 3500,
    image: "https://images.presentationgo.com/2025/04/modern-conference-room-setup.jpg",
  },
  {
    id: "large-meeting",
    name: "Large Meeting Room",
    capacity: 50,
    price: 1000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGhoqXk7uEGm3nJRpGa-f0vEGDwBiThxBlRzaBs8XeJYoSx4oUhdQ0Byuy&s=10",
  },
  {
    id: "small-meeting",
    name: "Small Meeting Room",
    capacity: 5,
    price: 800,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk3JZAzvRHtDybs5pcQwKKTyYeYQ3gtCb0fjKkIcx0Ozf7473zL6JVE_o&s=10",
  },
];

const addons: Addon[] = [
  {
    id: "speakers",
    name: "Speakers",
    price: 35,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPAl-ebo_Tt4LLGFP4oKHLrrNg6KAzxyjjd8MusJoKIpdAZMFQg6mWcbOO&s=10",
  },
  {
    id: "microphones",
    name: "Microphones",
    price: 45,
    image: "https://images-na.ssl-images-amazon.com/images/I/710rTMknbBL.jpg",
  },
  {
    id: "whiteboards",
    name: "Whiteboards",
    price: 80,
    image: "https://images.thdstatic.com/productImages/f4f08e12-f730-4d33-bb67-c77f924699a3/svn/luxor-boards-easels-mb4836ww-64_600.jpg",
  },
  {
    id: "projectors",
    name: "Projectors",
    price: 200,
    image: "https://www.viewsonic.com/vsAssetFile/global/img/slides/0projector/PA503W/PA503_L01.jpg",
  },
  {
    id: "signage",
    name: "Signage",
    price: 80,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXhRkVkvL7tV-_EqprOScuoVx7PoBU951GFAPbxSu7_3qRtYYBfbT_4FRt&s=10",
  },
];

const meals: Meal[] = [
  {
    id: "breakfast",
    name: "Breakfast",
    price: 50,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSorAyeagZgT4dSdE551p2sJ0mEg5YZqk1Sv9lEAGc4ie3cxv_RmpM2v23S&s=10",
  },
  {
    id: "lunch",
    name: "Lunch",
    price: 60,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8V6WmvRBKt-9BsC6dVNddbPwwDSbZ9zFdNEbrwU6kBvBvoqPsIO2FeI2B&s=10",
  },
  {
    id: "high-tea",
    name: "High Tea",
    price: 25,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYQmDzidUQqCJNmT4p06AJ0hu8bgFZWGiaUkfUc0yRvpONiD4FxlbtdH4&s=10",
  },
  {
    id: "dinner",
    name: "Dinner",
    price: 70,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMGOMY8YkoMDRgZT4n_xpK8AoEXrbbNAhg2dQV0OVdnw&s=10",
  },
];

function ProductSelectionPage({ onBack }: ProductSelectionPageProps) {
  const dispatch = useDispatch<AppDispatch>();

  const quantities = useSelector(
    (state: RootState) => state.selection.quantities
  );

  const [showDetails, setShowDetails] = useState(false);
  const [activeSection, setActiveSection] = useState<Section>("rooms");

  const getQuantity = (id: string) => quantities[id] || 0;

  const selectedItems: SelectedItem[] = [
    ...rooms.map((room) => ({
      id: room.id,
      name: room.name,
      type: "Room",
      price: room.price,
      quantity: getQuantity(room.id),
    })),
    ...addons.map((addon) => ({
      id: addon.id,
      name: addon.name,
      type: "Add-on",
      price: addon.price,
      quantity: getQuantity(addon.id),
    })),
    ...meals.map((meal) => ({
      id: meal.id,
      name: meal.name,
      type: "Meal",
      price: meal.price,
      quantity: getQuantity(meal.id),
    })),
  ].filter((item) => item.quantity > 0);

  const total = selectedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const roomSubtotal = rooms.reduce(
    (sum, room) => sum + room.price * getQuantity(room.id),
    0
  );

  const addonSubtotal = addons.reduce(
    (sum, addon) => sum + addon.price * getQuantity(addon.id),
    0
  );

  const mealSubtotal = meals.reduce(
    (sum, meal) => sum + meal.price * getQuantity(meal.id),
    0
  );

  const sectionContent = {
    rooms: {
      number: "01",
      title: "Venue Room Selection",
      description: "Choose the rooms for your conference.",
      subtotal: roomSubtotal,
    },
    addons: {
      number: "02",
      title: "Add-ons Selection",
      description: "Select the equipment your event needs.",
      subtotal: addonSubtotal,
    },
    meals: {
      number: "03",
      title: "Meals Selection",
      description: "Enter the number of attendees for each meal.",
      subtotal: mealSubtotal,
    },
  };

  const currentSection = sectionContent[activeSection];

  return (
    <div className="planner-page">
      <Navbar
        onShowDetails={() => setShowDetails(true)}
        onBack={onBack}
        activeSection={activeSection}
        onNavigate={setActiveSection}
      />

      <main className="planner-content">
        <section className="planner-heading">
          <p className="eyebrow">PLAN YOUR EVENT</p>
          <h1>
            {activeSection === "rooms" && "Choose Your Conference Room"}
            {activeSection === "addons" && "Choose Your Add-ons"}
            {activeSection === "meals" && "Choose Your Meals"}
          </h1>
          <p>
            Select your event requirements and track your estimated expenses.
          </p>
        </section>

        <section className="selection-section">
          <div className="section-heading">
            <div>
              <span className="section-number">
                {currentSection.number}
              </span>
              <h2>{currentSection.title}</h2>
              <p>{currentSection.description}</p>
            </div>

            <strong>
              Subtotal: ${currentSection.subtotal.toLocaleString()}
            </strong>
          </div>

          {activeSection === "rooms" && (
            <div className="product-grid">
              {rooms.map((room) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  quantity={getQuantity(room.id)}
                  onIncrease={() => dispatch(increaseQuantity(room.id))}
                  onDecrease={() => dispatch(decreaseQuantity(room.id))}
                />
              ))}
            </div>
          )}

          {activeSection === "addons" && (
            <div className="product-grid">
              {addons.map((addon) => (
                <AddonCard
                  key={addon.id}
                  addon={addon}
                  quantity={getQuantity(addon.id)}
                  onIncrease={() => dispatch(increaseQuantity(addon.id))}
                  onDecrease={() => dispatch(decreaseQuantity(addon.id))}
                />
              ))}
            </div>
          )}

          {activeSection === "meals" && (
            <div className="product-grid">
              {meals.map((meal) => (
                <MealCard
                  key={meal.id}
                  meal={meal}
                  quantity={getQuantity(meal.id)}
                  onQuantityChange={(quantity) =>
                    dispatch(setQuantity({ id: meal.id, quantity }))
                  }
                />
              ))}
            </div>
          )}
        </section>

        <section className="grand-total-section">
          <div>
            <p>YOUR CURRENT ESTIMATE</p>
            <h2>Total Cost for the Event</h2>
          </div>

          <strong>${total.toLocaleString()}</strong>

          <button onClick={() => setShowDetails(true)}>
            Show Details
          </button>
        </section>
      </main>

      {showDetails && (
        <DetailsModal
          items={selectedItems}
          total={total}
          onClose={() => setShowDetails(false)}
        />
      )}
    </div>
  );
}

export default ProductSelectionPage;
