import React from 'react';
import { useQuery, useMutation, gql } from '@apollo/client';
import { Link, useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { MessageCircle, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

const GET_CHATS = gql`
  query GetChats {
    chats(order_by: [{ created_at: desc }]) {
      id
      title
      created_at
    }
  }
`;


const CREATE_CHAT = gql`
  mutation CreateChat($title: String!) {
    insert_chats_one(object: { title: $title }) {
      id
      title
      created_at
    }
  }
`;

interface Chat {
  id: string;
  title: string;
  created_at: string;
}

export const ChatsPage: React.FC = () => {
  const navigate = useNavigate();

  const { loading, error, data, refetch } = useQuery<{ chats: Chat[] }>(GET_CHATS, {
    errorPolicy: 'all',
    onError: (error) => {
      console.error('GraphQL error:', error);
      toast.error('Failed to load chats');
    }
  });

  const [createChat] = useMutation(CREATE_CHAT);

  const handleNewChat = async () => {
    try {
      const title = `New Chat ${new Date().toLocaleTimeString()}`;
      const { data } = await createChat({ variables: { title } });

      if (data?.insert_chats_one) {
        toast.success('Chat created!');
        refetch(); // refresh chat list
        navigate(`/messages/${data.insert_chats_one.id}`); // go to chat
      }
    } catch (err: any) {
      console.error('Error creating chat:', err);
      toast.error('Failed to create chat');
    }
  };

  if (loading) {
    return (
      <Layout title="Chats">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout title="Chats">
        <div className="text-center py-16">
          <MessageCircle className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Failed to load chats
          </h3>
          <p className="text-gray-500 mb-4">
            There was an error connecting to the server.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="text-blue-600 hover:text-blue-500 font-medium"
          >
            Try again
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Chats">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Your Chats</h2>
          <button
            onClick={handleNewChat}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>New Chat</span>
          </button>
        </div>

        {!data?.chats || data.chats.length === 0 ? (
          <div className="text-center py-16">
            <MessageCircle className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No chats yet
            </h3>
            <p className="text-gray-500 mb-6">
              Start a conversation by creating your first chat.
            </p>
            <button
              onClick={handleNewChat}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create Your First Chat
            </button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data.chats.map((chat) => (
              <Link
                key={chat.id}
                to={`/messages/${chat.id}`}
                className="block bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-blue-300 transition-all group"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <MessageCircle className="h-8 w-8 text-blue-500 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                      {chat.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Created {new Date(chat.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};
