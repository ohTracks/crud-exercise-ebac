const API_URL = "https://6b344f0d49844334f9c293f8.mockapi.io/httpv1/clients";

const clientForm = document.getElementById("clientForm");
const clientList = document.getElementById("clientList");
const clientCount = document.getElementById("clientCount");

// done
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

// done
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

// done
function renderClients(clients) {
  clientList.innerHTML = "";

  clients.forEach((client) => {
    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Excluir";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", () => {
      deleteClient(client.id);
    });

    const card = document.createElement("div");
    card.classList.add("client-card");

    const nameCard = document.createElement("h3");
    nameCard.textContent = client.name;

    const emailCard = document.createElement("p");
    emailCard.textContent = client.email;

    card.appendChild(nameCard);
    card.appendChild(emailCard);
    card.appendChild(deleteBtn);

    clientList.appendChild(card);
  });
  clientCount.textContent = `${clients.length} clientes`;
}

async function deleteClient(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Erro ao deletar cliente");
        }
    
        await getClients();
    } catch (error) {
        console.error("Erro:", error);
    }
}
getClients();
