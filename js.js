const API_URL = "https://6b344f0d49844334f9c293f8.mockapi.io/httpv1/clients";

const clientForm = document.getElementById("clientForm");
const clientList = document.getElementById("clientList");
const clientCount = document.getElementById("clientCount");

// register client
clientForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const novoNome = document.getElementById("name").value.trim();
  const novoEmail = document.getElementById("email").value.trim();

  const client = {
    name: novoNome,
    email: novoEmail,
  };

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(client),
    });
    if (!response.ok) {
      throw new Error("Erro ao enviar cliente");
    }
    await getClients();
    clientForm.reset();
  } catch (error) {
    console.error("Erro:", error);
  }
});

// fetch GET
async function getClients() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Erro ao buscar clientes");
    }

    const clients = await response.json();

    renderClients(clients);

    return clients;
  } catch (error) {
    console.error("Erro:", error);
  }
}

// show clients in clientList
function renderClients(clients) {
  clientList.innerHTML = "";

  //if no client, show message
  if (clients.length === 0) {
    const message = document.createElement("p");

    message.textContent = "Nenhum cliente cadastrado.";
    message.classList.add("empty-message");

    clientList.appendChild(message);
  } else { // else render clients
    clients.forEach((client) => {
      const deleteBtn = document.createElement("button");

      deleteBtn.textContent = "Excluir";
      deleteBtn.classList.add("delete-btn");

      deleteBtn.addEventListener("click", () => {
        deleteClient(client.id);
      });

      const card = document.createElement("div");
      card.classList.add("client-info");

      const nameCard = document.createElement("h3");
      nameCard.textContent = client.name;

      const emailCard = document.createElement("p");
      emailCard.textContent = client.email;

      card.appendChild(nameCard);
      card.appendChild(emailCard);
      card.appendChild(deleteBtn);

      clientList.appendChild(card);
    });
    if (clients.length > 0) { // if has client 
      if (clients.length === 1) { // if 1+ client
        clientCount.textContent = `${clients.length} cliente`; // cliente
      } else {
        clientCount.textContent = `${clients.length} clientes`; // clienteS
      }
    } else clientCount.textContent = "Nenhum cliente"; // else no client message
  }
}
getClients(); // get and render clients when page loaded

// delete clients, remove from clientsList and api
async function deleteClient(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Erro ao deletar cliente");
    }

    await getClients();
  } catch (error) {
    console.error("Erro:", error);
  }
}
