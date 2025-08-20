# Use a stable Node image
FROM node:23-bullseye

# Set working directory
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install
RUN npm install dotenv
RUN npm install bootstrap

# Copy the rest of the frontend code
COPY . .

# Expose the dev server port
EXPOSE 3000

# Start the dev server
CMD ["npm", "run", "dev"]
# CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "3000"]
# docker run -it -p 3000:3000 <ID> npm run dev -- --host 0.0.0.0 --port 3000